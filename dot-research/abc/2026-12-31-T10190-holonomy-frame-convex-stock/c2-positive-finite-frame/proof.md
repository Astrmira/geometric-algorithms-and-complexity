# Finite local orientation consistency and positive projective frames for exact axis-ellipse ball realizations

This is an intermediate discrete rigidity theorem between the boundary-sphere reconstruction of 137 and the conjectural dense projective normal form. It gives exact oriented determinant consistency on large families of accessible four-point ellipses, and a coherent **positive homogeneous frame normalization**. It does not yet give convergence of the other mapped labels to the axis feature points.

## 1. Orientation propagation on the admissible-quadruple graph

Use the finite stock and exact axis-ellipse trace representation hypotheses of 137, with distinct actual target sites. Set
\[
               A_p=(1,x_p,y_p,y_p^2,x_p^2),\qquad
               H_p=(1,X_p,|X_p|^2)
\]
as homogeneous row vectors (or their transposes when used in columns). The source order is chosen so the x² coefficient is last.

Call a four-subset I of the stock admissible if there is a genuine axis-parallel ellipse in the allowed open parameter family through exactly these four original boundary labels, and their four A-rows are independent. By 137 the normalized actual ball through their four images is uniquely reconstructed, with exactly the strict off-boundary signs of the source ellipse, and the first four affine coordinate rows of the H-values are independent. Define
\[
          e_I=\operatorname{sgn}\left(
             \frac{\det[(1,X_p)]_{p\in I}}
                  {\det[(1,x_p,y_p,y_p^2)]_{p\in I}}\right)\in\{+1,-1\}.
\]
The determinants use any one common label ordering, so the ratio's sign is independent of that ordering. Both are nonzero by 137.

Form the graph whose vertices are admissible four-subsets, two joined if they share exactly three labels. Then \(e_I\) is constant on each connected component. Indeed let I,J be adjacent and K their five-label union. By genuine ellipse admissibility every fifth label off I has nonzero source and strict reconstructed target power; hence the augmented five-by-five determinants for K in both feature spaces are nonzero. The determinant identities (1),(2) of 137 imply
\[
              \operatorname{sgn}(\det[H_p]_{p\in K}/
                                        \det[A_p]_{p\in K})=e_I.
\]
The same from J gives e_J, with any permutations changing numerator and denominator together. Therefore e_I=e_J.

This is a sign theorem, not an equality of all determinant magnitudes or of orientations across disconnected admissible graphs.

## 2. Local cluster families give a whole coherent orientation component

Let an allowed genuine ellipse E_0 be compactly inside U and interior to the parameter family. Choose k≥6 distinct points on its actual boundary, with the property that **any four** A-vectors there are independent. Such choices exist on every genuine ellipse. Indeed any three distinct boundary points are physically noncollinear, so their affine coordinate rows and hence their A-vectors are independent. The lifted A-span of the full ellipse boundary has dimension four, via reducing by axis-affine scaling/translation to the unit circle and evaluating the four vertices, as in 134. Given a previously selected independent triple, choose a linear functional on that four-dimensional boundary span that annihilates the triple but does not vanish identically on the boundary. Its restriction to the ellipse parametrization is a nonzero trigonometric polynomial of degree at most two, hence has only finitely many zeros on one circle (by multiplying by an appropriate power of e^{iθ} to get a nonzero univariate polynomial). A new point outside those zeros has A-vector independent of the triple. Thus choosing successively outside the finite union of all forbidden zeros for the previously selected triples, and avoiding prior points, gives any prescribed finite k.

These baseline points live on the same ellipse and consequently their *five*-row determinants would be zero; they are **not** the actual projective frame we will use. Take k sufficiently small mutually disjoint open neighborhoods V_1,...,V_k of them in U. For every choice of four points from different neighborhoods, their source rows remain independent and fit a unique normalized genuine axis-parallel ellipse close to E_0 (same inverted four-by-four evaluation system as 134). Since the baseline family is finite, neighborhoods can be chosen so all four-point fitted ellipses are genuine, compactly contained in U, and remain within the permitted parameter family, by openness of those properties.

Now assume the actual finite stock P has at least one label in each neighborhood and is generic in the **five-row** sense: no five distinct labels have dependent A rows. In particular no fitted ellipse can have a fifth boundary label. This assumption holds almost surely under any ordinary absolutely continuous planar sampling law, since the five-row determinant is a nonzero polynomial on five independent points (one can choose them inductively outside the span-zero sets of these independent coordinate monomials). The assumption can be replaced by just the asserted absence of any extra boundary label for the constructed four-point ellipses.

Then every four-subset consisting of one label from each of four distinct neighborhoods is admissible. All such quads belong to one connected component of the graph in section 1: replace the chosen neighborhood set by another in single swaps of neighborhoods not currently in the set, and replace individual labels within chosen neighborhoods in single swaps. Every intermediate quad still uses four distinct neighborhoods. Hence all these quads have the same orientation factor e. For every fifth label anywhere in P added to one of these quads, the ratio of five-row determinant signs is e. In particular all five-sets drawn from labels of five distinct neighborhoods have this coherent orientation. This orientation agreement is about the actual perturbed generic stock labels, not the common-ellipse baseline points.

## 3. Positive projective frame normalization and exact side certificates

Take six **actual labels** \(p_1,\ldots,p_6\), one from each of six of the neighborhoods above. For readability regard A_i and H_i as columns. Any five of these columns on either side are independent: on the source side by genericity, on the target side by the reconstructed unique sphere of any four and its strict fifth-label sign (or the nonzero determinant relation of 137). Their five-column determinant orientation ratio is e. Put
\[
        A=[A_1\ \cdots\ A_5],\quad H=[H_1\ \cdots\ H_5],\qquad
        \alpha=A^{-1}A_6,\quad\beta=H^{-1}H_6.
\]
All coordinates α_j,β_j are nonzero (each replacement five-tuple is independent). By Cramer's rule, each α_j is the ratio of the determinant with the j-th source column replaced by A_6 to the original determinant; likewise β_j for the target. The orientation factor e is the same for both the original five-tuple and every replacement five-tuple. The replacement ordering introduces the same permutation on both sides. Hence
\[
                              \beta_j/\alpha_j>0
                              \quad (j=1,\ldots,5).                 \tag{1}
\]
Define the invertible homogeneous matrix
\[
                       M=H\,\operatorname{diag}(\beta_j/\alpha_j)
                                         A^{-1}.                    \tag{2}
\]
It sends A_j to the positive multiple \((\beta_j/\alpha_j)H_j\) for j≤5 and sends A_6 exactly to H_6. Its determinant sign is e. Projectively it is the unique map matching these six frame rays (up to multiplication by an overall nonzero scalar), with the chosen scalar in (2) ensuring all six anchor rays have positive orientation. Indeed any projective map matching the first five must send each source basis vector to some nonzero scalar times the matching H_j; matching the sixth gives all five scalars proportional to the ratios in (1).

For every other **actual** label p let
\[
                                  z_p=M^{-1}H_p .
\]
Use this as an oriented homogeneous vector, without yet dividing by its first coordinate. For every four-anchor subset I of the six and any remaining p, we have exactly
\[
           \operatorname{sgn}\det[A_{i_1},A_{i_2},A_{i_3},A_{i_4},z_p]
                =\operatorname{sgn}\det[A_{i_1},A_{i_2},A_{i_3},A_{i_4},A_p].
                                                                        \tag{3}
\]
For p∈I both sides zero. Otherwise I is admissible in the same component, so target/source signs have factor e by sections 1–2. Applying M^{-1} to the five target columns multiplies the determinant by sign det M=e; and its first four transformed columns are the corresponding A_i up to positive factors by (1),(2) (the sixth has factor one). This proves (3). The result holds for all remaining labels, not just the labels near the baseline ellipse.

In particular the five coordinates \(A^{-1} z_p\) and \(A^{-1}A_p\) have the same signs componentwise, by Cramer's rule using four of the initial five anchors. For p not one of the initial five all these coordinates are nonzero by the generic five-row condition. A **positive** norm normalization of the oriented vectors \(A^{-1}z_p\), e.g. divide by their l¹ norms, therefore places them in the same signed projective simplex chambers as the corresponding source vectors. This can be useful for subsequential compactness. We do NOT assume that the original feature-coordinate-zero of z_p is positive, or even nonzero, at arbitrary nonanchor p. If a dehomogenization of z_p in that coordinate is attempted, its denominator sign must be tracked; (3) is a homogeneous side statement, not an unconditional affine-chart side statement after such division.

The theorem supplies a genuine locally coherent set of finite order constraints and a positively oriented exact six-anchor projective normalization. It does not make \(z_p\) proportional to \(A_p\) for a seventh point; lying in a fixed frame sign chamber is weaker than such a metric/projective coincidence. Varying the many admissible quad tests among other cluster labels may give further constraints, but a proof of dense local projective convergence would require more than these finite certificates. In particular the dense-stock normal-form conjecture 137 remains unproved.

## 4. Controls

The native replay chooses six rational distinct common-circle baseline points with every four A-evaluations independent, perturbs to generic rational actual labels near all six (including extra labels in each cluster and additional off-neighborhood labels), verifies all mixed-neighborhood four-point fitted genuine ellipses and their absent fifth boundary labels, and uses a sufficiently small actual parabolic/saddle-type coordinate lift whose recovered four-point spheres have all strict off-boundary signs. It checks graph-component orientation constancy, Cramer signs and the positive projective normalization, and all mixed anchor/nonanchor side determinants (3). The explicit true near-parabolic realization checks these finite certificates, not an enumeration of general realizations nor a proof of dense convergence.
