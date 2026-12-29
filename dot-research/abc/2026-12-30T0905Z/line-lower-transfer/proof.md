
# A limitation from the 2026 planar-line net breakthrough

The preceding origin-plane incidence estimate cannot be a linear bound at all thresholds and arbitrary ray multiplicities. A recent primary result supplies a clear lower transfer for the auxiliary origin-plane trace family. We also identify the logarithmic-scale restriction intrinsic to that paper's random-sampling theorem, so it cannot by itself prove the polynomial-window all-threshold result sought in C1. This note distinguishes the auxiliary geometry from literal free balls throughout.

## 1. Source and exact parameter barrier

Ilay Hoshen and Wojciech Samotij, *Optimal lower bounds for epsilon-nets for lines in the plane*, arXiv:2608.11457v1, August 2026:
<https://arxiv.org/abs/2608.11457> and the full theorem at <https://arxiv.org/html/2608.11457v1>.

Their Theorem 1.1 establishes a tight logarithmic lower bound for strong nets of planar **line incidence** ranges along arbitrarily small fractions \(\varepsilon\): some stocks require \(\Omega(\varepsilon^{-1}\ln(1/\varepsilon))\). The main theorem treats uniform almost-regular linear hypergraphs; the geometric lower is obtained from structured lattice lines and independent random retention. The authors describe a ChatGPT-assisted simplification of their averaging argument in their paper. We use the theorem as a cited result, not a claimed original lower construction here.

The quantitative condition in their Theorem 1.2 for an \(r\)-uniform linear hypergraph on \(N\) vertices is
\[
                 (1-p)^r\Delta\ge C\ln N,
\]
with retention probability \(p\le2/3\), and a further condition on \(pN\) for their fixed almost-regularity factor. Their threshold fraction is \(\varepsilon=r/(4N)\), and their proof gives a retained sample of size at most \(2pN\) with net lower bound of order \(pN\).

Linearity implies the elementary bound
\[
                    \Delta\le(N-1)/(r-1)\le2N/r\qquad(r\ge2).
\]
Set \(s=pN\) and \(m=pr\). Using \((1-p)^r\le e^{-pr}\), the paper's condition entails
\[
                C\ln N\le 2s e^{-m}/m,\qquad
                m e^m\le 2s/(C\ln N).
\]
For \(m\ge1\) this implies \(m\le\ln(2s)\); the case \(m<1\) is already smaller. Hence its actual heavy threshold on the retained sample is at most
\[
                   \varepsilon(2pN)=pr/2=O(\ln s).
\]
Since the net lower bound is a fixed positive multiple of \(s\), the retained sample size is also at least that multiple of \(s\) for the chosen witness, so this is logarithmic in the actual sample size. This is a genuine parameter obstruction to using the theorem *directly* for polynomial absolute thresholds on the retained stock. It does not exclude a different argument for polynomial-scale random substructures.

The paper's specific lattice has \(N=(rM)^2\), \(r\asymp\ln M\), and roughly \(M\) slopes, with \(p=1/2\). Then the resulting retained witness \(P\) has size \(\Theta(N)\) and threshold \(\Theta(\ln |P|)\), by its lower bound on the selected net and the retained upper bound. Thus the scale barrier is realized by its actual chosen example, not merely a formal possibility.

## 2. Exact transfer to the auxiliary origin-plane family

Given any finite planar direction stock \(A=\{a_i\}\subset\mathbb R^2\), put actual three-dimensional \(P_i=(1,a_i)\). For an affine line \(\ell\) in the direction plane with equation \(\alpha+\beta a_1+\chi a_2=0\), its corresponding origin plane is
\[
                 \Pi_\ell=\{(x,y,z):\alpha x+\beta y+\chi z=0\}.
\]
Every label satisfies the exact equivalence
\[
                         P_i\in\Pi_\ell\quad\Longleftrightarrow\quad a_i\in\ell .
\]
Choose a single sufficiently large physical open ball containing the entire stock. Its restriction to \(\Pi_\ell\), by definition of the auxiliary origin-plane disk range space from the preceding theorem, gives exactly the original line incidence trace. Hence the Hoshen--Samotij lower theorem implies a logarithmic lower bound for this **auxiliary restricted ball range family**, already with one label per ray and absolute threshold of order \(\ln N\).

This shows that the high-threshold assumption of the origin-plane incidence-net upper bound cannot simply be removed to obtain universal linear nets. In particular, the auxiliary rank-plane branch of the grouped radial decomposition has genuine small-threshold complexity. However the restriction to \(\Pi_\ell\) is essential to this transfer. The large ball on the full stock contains *all* the labels, rather than only the line trace. This is **not** a lower proof for actual unrestricted balls in \(\mathbb R^3\).

## 3. Polynomial thresholds by cloning rays, and why this is not all scales

Take one of the above direction witnesses with \(N_0\) distinct directions and integer threshold \(t_0\asymp\ln N_0\), writing \(R_0=N_0/t_0\). For any positive integer \(q\), replace each label by \(q\) distinct physical sites on the same ray,
\[
                         P_{i,j}=s_{i,j}(1,a_i),\qquad s_{i,j}>0.
\]
Choose unequal scales on the same ray. The origin-plane relation remains literal because its equation is multiplied by \(s_{i,j}>0\). A common sufficiently large ball includes the whole finite stock. Every line range is converted exactly into all \(q\) copies of each of its labels, at the multiplied threshold \(k=q t_0\). Selecting a label in these cloned ranges is equivalent to selecting its ray: projecting any net to its set of base directions cannot enlarge its cardinality, and any base net gives a clone net by taking one representative per selected direction. Thus the cloned auxiliary family retains the same lower bound \(\Omega(R_0\ln R_0)\).

Fix any desired exponent \(0<a<1\). Choose
\[
             q=\left\lceil(N_0^a/t_0)^{1/(1-a)}\right\rceil,
                         \qquad N=qN_0,\quad k=q t_0 .
\]
Then as \(N_0\to\infty\),
\[
              k=N^a(1+o(1)),\quad R=N/k=R_0,\quad W=q .
\]
So there are auxiliary plane-restricted witnesses at every such target polynomial scale, along sequences of stock sizes. Their ray multiplicity \(W\) is large: indeed \(k^2/(WN)=t_0^2/N_0\to0\). They do not contradict the linear high-threshold estimate from the prior weighted incidence theorem, which requires \(k^2\) at least on the order of \(WN\). They do explain why using that estimate below its ray-multiplicity condition is not justified in general.

These clone constructions use a separately chosen multiplicity for each target scale. They do not provide one sample with full cost at an entire polynomial window; that remains a distinctly stronger problem. In particular the main monograph already warns that varying weights of whole-label copies of bounded-support ranges can have a much smaller integrated profile. We do not use this single-threshold transfer to claim any all-threshold result.

## 4. Independent exact finite grid and physical clone controls

The replay checks the paper's lattice-line template rather than the cited randomized lower theorem. Take an odd prime \(M\), even \(r\), \(n=rM\), the integer grid \([1,n]^2\), and slopes \(M/h\) for \(1\le h\le(M-1)/2\). A line starting from \((x,y)\in[1,n/2]\times[1,M]\) has the \(r\) points \((x+th,y+tM)\), \(0\le t<r\). Coprimality proves these are exactly its grid points. The degree upper bound is the number of slopes; the calculated average degree is half that number. Two distinct lines intersect in at most one vertex, so the hypergraph is linear.

Four finite banks use \((M,r)=(7,2),(11,4),(23,6),(17,12)\). The replay verifies literal grid-line equations, degree bounds, exact uniformity and all point pairs within edges for duplicate-edge intersections. Totals: 32,686 lines, 276,340 incidences and 1,184,814 pair-occurrence comparisons. It reports the exact \((1/2)^r\Delta\) parameter for each bank, illustrating its deterioration when \(r\) is increased. These small banks need **not** satisfy the cited asymptotic concentration hypothesis; no epsilon-net lower claim is inferred from their finite counts.

The additional clone control takes a small lattice template with five distinct positive radial scales per direction, for 180 actual three-dimensional sites. It checks 1,620 strict physical ball inclusions inside a common large ball and 1,620 exact origin-plane incidence equalities. The nine tested rich line traces each contain precisely the five copies of each of their two base labels. This independently audits the literal transfer and multiplicity mechanism. The novel planar logarithmic lower belongs to the cited paper; the transfer and threshold/multiplicity limitations are the deductions recorded here.
