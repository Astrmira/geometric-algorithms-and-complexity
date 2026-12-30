# Quantitative robustness addendum

The 24-cell theorem admits the explicit radius \(1/400\): require \(\|y_x-x\|_2<1/400\) for every label. This refers to the displayed radius-two mother coordinates, before any affine change or stereographic projection.

For a candidate triple outside the verified weak bank, the 16 signed affine rows \(a_i=\pm(x_i,1)\), with sign positive for selected and negative for unselected labels, have \(\{u:a_i\cdot u\ge0\ \forall i\}=\{0\}\). Otherwise extend the weak signs to all mother rows and use the extreme-ray argument in the main proof. By finite-dimensional separation, this polar condition means that zero is in the interior of the convex hull of the 16 signed rows in \(\mathbb R^5\).

Every facet of that convex hull has five affinely independent integral vertices. Subtract a fixed one from the other four to form the four-row matrix. Its signed cofactor normal is a nonzero integer vector \(v\), and its supporting equation has nonzero integer intercept \(b\). Each row being subtracted has norm \(\sqrt5\), so the four differences have norm at most \(2\sqrt5\). By the exterior-volume form of Hadamard's inequality, \(\|v\|_2\le(2\sqrt5)^4=400\). The distance of zero to every facet hyperplane is \(|b|/\|v\|\ge1/400\). Therefore that convex hull contains the radius-\(1/400\) Euclidean ball about zero. For every unit coefficient \(u\), some signed row has scalar product at most \(-1/400\). A strict perturbation of the physical rows by less than \(1/400\) cannot make this score nonnegative, since its affine last coordinate is unchanged and Cauchy--Schwarz bounds the score change by the perturbation norm.

For the stable five-row minors, multilinearity and Hadamard give the absolute change bound
\[
(\sqrt5+\epsilon)^5-(\sqrt5)^5
\le5\epsilon(\sqrt5+\epsilon)^4< 5(1/400)(9/4)^4<1,
\qquad \epsilon=1/400.
\]
The last strict inequality uses \(\sqrt5+1/400<9/4\). Every nonzero original determinant is a nonzero integer, so its sign remains unchanged. The old tangent exposure normal \(x\) has margin at least 2 against each other label and remains strictly exposing, since the change of score difference is at most \(4\epsilon\).

Finally, if a nongeneric perturbation within the open radius domain failed the theorem, its finitely many strict cap witnesses would survive further sufficiently small generic perturbation still within this domain. Thus exactly the same finite certificate proves the stated quantitative radius, not merely an unspecified neighborhood. No new enumeration or solver claim is needed.
