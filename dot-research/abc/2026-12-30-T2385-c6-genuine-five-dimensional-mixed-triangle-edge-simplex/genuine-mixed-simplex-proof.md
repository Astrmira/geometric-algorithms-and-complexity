# The residual triangle-edge simplex is a genuine physical facet

The edge-blocker addendum does not merely leave a formal combinatorial possibility. In a small rational ordinary 5D instance of that construction there is an actual 5-vertex facet consisting of three originals plus an auxiliary edge. This is a negative control for the proposed completion, not the global no-simplex impossibility.

Use the scaled planar coordinates \((s,t)\) of one long macro line with s=(0,1,4,13,37,101), M=9 suffix copies, tangent offsets
\[
u=(1273/32768,\ 123/4096,\ -887/16384,\ 665/32768,\ 359/32768,\ -2043/65536).
\]
Original 5D site rows are
\[
(s_i,t+u_i,s_i^2,s_i(t+u_i),t^2+2tu_i).
\]
This is the corresponding affine-rescaled edge-blocker stock. Let \(\delta=2^{-18}\) for translating cross covariance entries into these scaled coordinates. There are 54 originals. Auxiliary centers are the two original formulas at suffix 0 and M+1 per macro, plus the ordinary midpoint and two pair covariance guards for each pair of abscissas as in the addendum. Specifically for \(i<j\), \(x=(s_i+s_j)/2,v=s_j-s_i,C=(2+i+j)/2\), the guard coordinates are
\[
(x,0,x^2,0,0),\quad (x,0,x^2+Cv^2,\ \pm 2^{18}v^2,\ 0).
\]
There are 57 centers. Z uses all their nonzero pair directions, all nonzero four-label macro-offset planar-null relations, and the five coordinate directions, each normalized to primitive integer vector up to sign. It has 2024 distinct generators. Choose \(\tau=10^{-30}\) and \(G=\operatorname{conv}(\text{centers})+\tau Z\).

For the selected four-original same-suffix pattern \((0,0),(1,0),(2,0),(3,0)\), its recorded generator is
\[
w=(0,0,1211629568,-4731305,0).
\]
This moment tensor is indefinite (zero tt entry and nonzero mixed entry). The auxiliary exposed edge parallel to it will be part of a genuine simplex. The original triple is \((0,3),(2,4),(5,4)\) (zero-based macro indices).

Specify the affine supporting score as \(q=q_0+a q_1\) and constant \(h=h_0+a h_1\), where the five linear coefficients in the above ambient coordinates are
\[
q_0=(-22742055/94369447936,\ -20107882/2879927,\ 0,0,1),
\]
\[
q_1=(-15284381513757561/3489404706881536,\ 49162863525/26622045188,\ 4731305/1211629568,\ 1,0),
\]
and \(h_0=35342520377/2949045248,\ h_1=-4895490461228925/872351176720384\).
Use the exact value
\[
a=41775935104321623997444270829893535703112402048/
9331125373015948837103522785579767653342935462497984393 .
\]
The slash separates numerator and denominator; both are exact integers.

The accompanying rational checker reconstructs all sites, guards and generators, checks all nine designated row supports (each has six actual labels spanning dimension four), and verifies each original vertex strictly exposed in the actual hull with G. At this frozen q,h, exactly the three stated original scores are zero, all others positive. There is exactly one minimum center, sorted index 41, and exactly one orthogonal normalized generator w. The exact auxiliary minimum
\[
\min_{c\in C}q\cdot c+h-\tau\sum_{g\in Z}|q\cdot g|
\]
equals zero. The checker reconstructs the two auxiliary endpoints from this center, the unique minimizing endpoints of every nonorthogonal segment and the two choices of endpoint of w. It verifies both score zero and homogeneous rank five of their union with the three original contacts. Consequently these five points are precisely the vertices of an exposed 4-simplex facet of the actual 5-polytope. This is not a combinatorial proxy or a mere limiting root.

The witness specifically shows an offending edge direction from a same-row planar-null generator, not only a generic arbitrary edge of G. A higher-dimensional DHJ transfer of this witness would need to control all extra guard-center and generator ties; no such transfer is claimed by this certificate.