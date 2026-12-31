# Explicit infinitely many globally optimal noncanonical ordinary-ball lift spaces with suspended projective-plane PSD rank strata

Theorem161 gave a genuine noncanonical optimum on source R⁵; theorem163a gave the exact power-of-two global quadratic-dimension bounds, and163b generic noncanonical examples in R⁹. Here a simple two-generator Clifford construction produces explicit rational globally optimal noncanonical W at **every** source dimension \(2^r+1\), r≥2. The entire lower-rank PSD locus is a concrete suspended real projective plane. The result does not rely on an unverified high-dimensional projective-space nonembedding theorem or generic incidence.

## 1. Full statement

Let s≥4 be any positive multiple of four, m=s+1. Let \(J_1,J_2\) be real skew-orthogonal pairwise anticommuting matrices on R^s (e.g. left multiplication by i,j in each quaternionic dimension-four block). Choose a real unit vector w and a positive constant \(\mu\), and set
\[
        L_1=\mu J_1w,\qquad L_2=-\mu J_2w,\qquad
        \ell_j(u)=L_j\cdot u .
\]
Define a real homogeneous quadratic-feature subspace on \(u\in\mathbb R^s,v\in\mathbb R\):
\[
 \begin{split}
       U&=|u|^2,\qquad E=v^2+\ell_1(u)^2+\ell_2(u)^2,\\
       F&=uv+\ell_1(u)J_1u+\ell_2(u)J_2u,\\
       W&=\operatorname{span}\{U,E,F_1,\ldots,F_s\}.              \tag{1}
 \end{split}
\]
Then:
* dim W=s+2, and W admits an entire-space continuous exact ordinary-ball lift at its minimal finite ordinary-ball target dimension \(2s+2\), attaining the sharp optimum for denominator rank s (kernel dimension one). If s is a power of two, then k=s+2 is **globally the smallest nontrivial** quadratic dimension for such a lift on R^{s+1} by163a.
* W is not linearly congruent to a canonical norm-composition block space with **any** positive denominator split whatsoever. In fact there are no two distinct nonzero PSD rays in W whose represented matrix ranks sum to m.
* The actual PSD coefficient cone of W is a Lorentz cone, and the complete nonzero PSD rank spectrum is exactly \(\{3,s-1,s,s+1\}\) (with repeated values removed when s=4). Its rank-three ray E is unique when s≥8. The entire locus of boundary PSD rays having rank at most s−1 is homeomorphic to the \((s-4)\)-fold reduced suspension of the real projective plane:
\[
             \left\{[q]\text{ PSD boundary ray}:\operatorname{rank}q
                        \le s-1\right\}\ \cong\ \Sigma^{s-4}RP^2 .
                                                               \tag{2}
\]
The basepoint in this suspension model corresponds to E (rank three); every other point in the locus has rank exactly s−1. Every PSD boundary ray outside this locus has rank s, and PSD interior forms have rank s+1.

For every such s divisible by four, one can choose \(J_1,J_2\) block-diagonal signed permutation matrices for left quaternion i,j multiplication, w a standard coordinate unit vector in the first block, and \(\mu=3/4\). Then the construction is entirely rational on rational input coordinates (the physical numerator linear correction can be diagonal rational). Thus (1) gives explicit rational globally optimal noncanonical spaces for all m=5,9,17,33,... with precisely described rank loci. It is not an existence-by-genericity statement. This is a theorem about the intrinsic represented PSD ranks of real source quadratic forms, and exact ordinary-ball geometry; not every quadratic W or every optimum in these dimensions is classified by it.

## 2. Real ordinary-ball lift and the exact PSD cone

The vectors u,J₁u,J₂u are pairwise orthogonal with common norm |u|; anticommutation makes \(J_1^TJ_2\) skew, while J₁,J₂ themselves are skew. Consequently the actual polynomial norm identity is
\[
                                  |F|^2=U E.
\]
All s mixed component forms have independent u_i v blocks; E has pure v², U nonzero pure u², so dim W=s+2. Moreover U+E is positive definite. By154 its minimal finite ball ambient dimension is \(m+k-1=2s+2\).

This is the two-frame special case of the real ordinary-ball construction of158, but we give the chart explicitly. Take constant C>0 and real invertible R with \(R^T R=C I+L_1 L_1^T+L_2 L_2^T\), and put
\[
               d=1+U,\qquad
               \Lambda=(F,v,\sqrt C,Ru),\qquad
               X=\Lambda/d\ \in\mathbb R^{2s+2}.
\]
One has
\[
       |\Lambda|^2=U E+v^2+C+C U+\ell_1^2+\ell_2^2
                                     =(1+U)(E+C).
\]
The homogeneous coordinates (d,\Lambda,E+C) form a full basis of the original degree≤2 source feature space: the constant numerator gives 1, Ru and v give the linears, and d,E+C,F recover the entire W. The actual map is injective (recover positive d from the constant numerator divided by d, then u and v) and continuous on all real source points.

Every genuine PD source W-ellipsoid has power
\(q=aU+cE+b\cdot F+D\cdot u+Gv+H\)
with c>0 by restriction to u=0. Dividing by d gives
\[
 q/d=a+c|X|^2+b\cdot X_F+D\cdot R^{-1}X_u+G X_v+
                           (H-a-cC) X_{\sqrt C}/\sqrt C .
\]
The positive coefficient c is the squared physical norm coefficient. Normalizing by c gives an actual ordinary-sphere interior power; its radius is positive because the genuine source ellipsoid contains a point with negative q. Thus every interior/exterior/boundary membership sign is preserved exactly on the entire source. By156, k=s+2 attains the prescribed rank-s optimum; if s is a power of two, global optimality follows from the Hopf–Stiefel sharp intervals163a. For the claimed rational specialization use C=1 and w a coordinate vector; J₁w,J₂w are signed distinct coordinate vectors. Then \(R=\operatorname{diag}(5/4\text{ on these two coordinates},1\text{ otherwise})\) works when \(\mu=3/4\).

Now compute the source PSD cone directly. A homogeneous source form is \(q_2=aU+cE+b\cdot F\). If PSD, c≥0 by u=0; when c=0 positive semidefiniteness forces b=0 by varying free v, and a≥0. Suppose c>0. For b≠0 define
\(P_b=\operatorname{span}_{\mathbb R}(b,J_1^Tb,J_2^Tb)\), a real three-dimensional subspace with orthogonal equal-norm generators, and let \(\pi_b\) denote orthogonal projection onto it. Completing squares gives
\[
 \begin{split}
 q_2={}&c(v+b\cdot u/(2c))^2+
   c\sum_{j=1}^2(\ell_j(u)+(J_j^Tb)\cdot u/(2c))^2\\
   &+a|u|^2-\frac{|b|^2}{4c}|\pi_b u|^2 .
 \end{split}                                                   \tag{3}
\]
If b=0 the final subtracted term is zero. The condition a≥|b|²/(4c) suffices. If b≠0 and the inequality fails, choose a nonzero u in the three-space P_b annihilating the two residual linear forms in the second square sum, then choose v canceling the first square. This gives q₂<0. If b=0 and a<0 choose nonzero u in ker L₁∩ker L₂ and v=0, again negative. Thus the exact PSD parameter cone is
\[
                            a,c\ge0,\qquad 4ac\ge |b|^2.        \tag{4}
\]
For c>0 and strict \(4ac>|b|^2\), the final terms in (3) dominate a positive multiple of |u|² and the v square then proves positive definiteness, so full rank s+1. The unique c=0 nonzero ray U has rank s.

At c>0 boundary rays, divide by c to parameterize them uniquely by \(y=b/(2c)\) as
\[
                      Q_y=|y|^2 U+E+2y\cdot F .
\]
At y=0 this is E, of rank three because L₁,L₂ are independent. If y≠0, denote \(T_j(y)=L_j+J_j^T y\) and the corresponding two-row matrix T. Formula (3) becomes
\[
 Q_y=(v+y\cdot u)^2+\sum_j(T_j(y)\cdot u)^2
                                  +|y|^2|\pi_{P_y^\perp}u|^2.  \tag{5}
\]
The last sum of squares has row span P_y^\perp of dimension s−3; the additional u-only residual rows contribute the rank of their orthogonal projections onto P_y; and the v-dependent square is independent of all these u-only rows. Therefore
\[
                \operatorname{rank}Q_y=s-2+
                             \operatorname{rank}(T(y)|_{P_y}),
                          \qquad y\ne0.                         \tag{6}
\]
Here \(T(y)|_{P_y}\) is the actual linear map from P_y to R², equivalently the two projected row vectors. This rank formula is exact for the partial Clifford frame, not borrowed from the full-frame s−1 case.

## 3. No complementary positive rank pair, hence noncanonical under every split

Observe
\[
                           \sum_{j=1}^2 J_j L_j=0
\]
since \(J_1^2=J_2^2=-I\) and the two coefficients have opposite sign. If for y≠0 one had rank \(T(y)|_{P_y}=0\), each row \(L_j+J_j^T y\) would annihilate \(J_j^Ty\in P_y\), so
\[
               \langle J_j L_j,y\rangle+|y|^2=0,\qquad j=1,2.
\]
Sum these identities: \(2|y|^2=0\), contradiction. Thus every y≠0 boundary ray has rank s−1 or s by (6). In particular all nonzero PSD rays other than E have rank at least s−1. For s≥4, \(2(s-1)>s+1=m\). Two distinct PSD rays whose ranks sum to m therefore cannot both differ from E. If one equals E, the other would need rank \(m-3=s-2\), impossible for a ray other than E. This proves the absence of any complementary-rank pair of distinct PSD rays, without assuming a particular denominator split or relying only on minimum rank.

By contrast, a canonical norm-composition block space on R^m, for any split into positive dimensions s',t', contains the distinct PSD pure squared-norm rays of ranks s' and t' summing to m. Real invertible linear source congruence transports the PSD cone and its projective ray space while preserving represented matrix ranks. Affine translations only add lower-order terms and do not change the quadratic span. Hence W cannot be congruent to any canonical norm-composition block space under **any** split. This proves the infinite explicit noncanonical family, even where the minimum PSD rank alone would not exclude all canonical splits.

## 4. Exact lower-rank locus in physical PSD ray coordinates

The four vectors
\[
                 w,\quad J_1w,\quad J_2w,\quad J_1J_2w
\]
are orthonormal: each J is orthogonal and skew, their product is also skew-orthogonal, and the mixed inner products vanish by anticommutation. Write y in these coordinates and the orthogonal remainder:
\[
     a_0=\langle w,y\rangle,\quad
     b_0=\langle J_1w,y\rangle,\quad c_0=\langle J_2w,y\rangle,\quad
     d_0=\langle J_1J_2w,y\rangle,\quad
     y_\perp\in\mathbb R^{s-4},\qquad r=|y|.
\]
For y≠0, the vectors \(y,J_1^Ty,J_2^Ty\) are an orthogonal basis of P_y with common norm r. The two residual row inner products with this basis, without division by r (which would not affect rank), are exactly
\[
 M_y=\begin{pmatrix}
       \mu b_0&r^2-\mu a_0&-\mu d_0\\
       -\mu c_0&-\mu d_0&r^2+\mu a_0
                        \end{pmatrix}.                          \tag{7}
\]
For example the first off-diagonal entry in the last two columns uses \(\langle L_1,J_2^Ty\rangle=\mu\langle J_2J_1w,y\rangle=-\mu d_0\), and the diagonal entries use \(J_j^2=-I\). This is the actual restricted residual matrix from (6). It has rank≥1 as proved above. Its last two columns form a real symmetric block with trace \(2r^2>0\). Thus rank one of M_y holds exactly when this block has determinant zero and the first column lies in its one-dimensional image. The determinant condition is
\[
                        r^4=\mu^2(a_0^2+d_0^2).
\]
Since r>0, the pair (a₀,d₀) is nonzero and we can write it uniquely using an angle in the circle \(\theta\in\mathbb R/(2\pi\mathbb Z)\):
\[
                     (a_0,d_0)=\frac{r^2}{\mu}(\cos\theta,\sin\theta).
                                                               \tag{8}
\]
The symmetric block is then \(r^2\begin{pmatrix}1-\cos\theta&-\sin\theta\\-\sin\theta&1+\cos\theta\end{pmatrix}\) of rank one, and its kernel line is generated locally by \((\cos(\theta/2),\sin(\theta/2))\). Hence the first-column condition is exactly
\[
                      b_0\cos(\theta/2)-c_0\sin(\theta/2)=0.    \tag{9}
\]
Changing the representative of θ by 2π negates both coefficients, so this condition is globally well-defined on the circle. Equation (8) implies \(r^2\ge a_0^2+d_0^2=r^4/\mu^2\), hence 0<r≤μ. In fact y=μ w satisfies (8),(9), giving rank one and hence genuine rank s−1. Taking y with r>μ gives rank two and hence true rank s. Together E at y=0 and full PD forms, every claimed rank exists.

## 5. Thom-space identification and exact suspension topology

Let \(\mathcal M\to S^1\) be the real Möbius line bundle, represented concretely by the lines
\[
          \mathcal M_\theta=
                  \{(b,c)\in\mathbb R^2:
                    b\cos(\theta/2)-c\sin(\theta/2)=0\}.
\]
Indeed the unit generator \((\sin(\theta/2),\cos(\theta/2))\) changes sign after increasing θ by 2π. Set \(\mathcal E=\mathcal M\oplus\epsilon^{s-4}\) with its usual induced Euclidean bundle metric. Its fiber at θ consists exactly of the allowed triples \(\xi=(b,c,\eta)\) with \((b,c)\in\mathcal M_\theta,\eta\in\mathbb R^{s-4}\). It has real rank s−3. Let \(D(\mathcal E)\) denote its closed unit disk bundle and \(S(\mathcal E)\) its unit sphere boundary bundle.

Define a map from this compact disk bundle to the y-coordinate of the PSD boundary rays as follows. At \((\theta,\xi)\) with \(\|\xi\|\le1\), put
\[
            r=\mu\sqrt{1-\|\xi\|^2},\qquad
            (a_0,d_0)=\frac{r^2}{\mu}(\cos\theta,\sin\theta),
                  \qquad (b_0,c_0,y_\perp)=r\,\xi .             \tag{10}
\]
This is continuous and single-valued globally in the bundle (no choice of sign is needed for the actual fiber vector ξ). If \(\|\xi\|<1\), it gives nonzero y with norm r since
\[
         |y|^2=r^4/\mu^2+r^2\|\xi\|^2=r^2 .
\]
Equations (8),(9) hold exactly, so Q_y has rank s−1. Conversely every nonzero deficient y from §4 determines r, the unique circle angle θ from nonzero (a₀,d₀), and the unique \(\xi=(b_0,c_0,y_\perp)/r\) of norm \(\sqrt{1-r^2/\mu^2}<1\); it lies in the stated fiber. Thus (10) is bijective between the open-fiber-disk part \(\|\xi\|<1\) and all nonzero y with rank s−1. For \(\|\xi\|=1\), and only there, the map gives y=0, which is the ray E of rank three. Hence it factors as a continuous bijection
\[
 D(\mathcal E)/S(\mathcal E)\ \longrightarrow\
       \{y\in\mathbb R^s:\operatorname{rank}Q_y\le s-1\}.
\]
The quotient domain is compact, the image is Hausdorff in the real y-chart, and so the map is a homeomorphism. Compactness also guarantees no missing points at arbitrarily large y; the c=0 PSD boundary ray U has rank s and is excluded from this locus. The y-chart maps homeomorphically into the actual PSD ray space by its unique c=1 parameterization (equivalently normalize all rays by a+c=1), so this is a homeomorphism for the intrinsic represented PSD locus, not merely for a coefficient-model subset without its topology.

The quotient \(D(\mathcal E)/S(\mathcal E)\) is by definition the Thom space of the bundle, or equivalently the one-point compactification of its open disk/total space. The real Möbius line Thom space is RP²: explicitly its total space represented as \((\alpha,t)\) for \(\alpha\in S^1,t\in\mathbb R\) modulo \((\alpha,t)\sim(-\alpha,-t)\) maps homeomorphically to \(RP^2\setminus\{[0:0:1]\}\) via \([\alpha_1:\alpha_2:t]\); adding the point at infinity gives RP². Adding a trivial rank-(s−4) real summand forms the product of this total space with \(\mathbb R^{s-4}\). The one-point compactification of a product of locally compact Hausdorff spaces is the smash product of their pointed one-point compactifications (compact product with the infinity-coordinate subsets collapsed), giving
\[
                        \operatorname{Th}(\mathcal E)
                             \cong RP^2\wedge S^{s-4}
                             =\Sigma^{s-4}RP^2 .
\]
The same argument includes s=4 by interpreting the zero trivial summand as giving the original pointed space without suspension. This proves (2) exactly. At s=4 it recovers the noncanonical projective-plane regime of159 by another explicit choice of residuals. In larger dimensions it identifies a whole sequence of genuine optimal source quadratic spaces by suspended projective-plane strata rather than a mere matrix inequality.

The actual topological relation is between the rank-stratified PSD cone representations and ordinary-ball exact lifts through real norm composition. It does not assert the existence of embeddings of arbitrary projective spaces into low-dimensional Euclidean space: the exhibited space is a specific Thom-space quotient with specified coefficients and fibers. In particular no external nonembedding theorem for RP⁶ is required. The infinite global dimension optimality uses the power-of-two result163a, not naive extrapolation from small-dimensional division algebra norms.

## 6. Independent controls

Native replay checks the genuine rational Clifford blocks and ordinary-ball powers for several source dimensions, both actual rank formulas and explicit nonzero deficiency examples, the complete parameterization (10) on exact rational circle and disk parameter values, and constructive inversion on its nonzero image. It also checks the complementary rank obstruction for the actual exact rank spectrum. The continuity, topology, all-source rank classification and infinite optimality are proved in the preceding sections; native finite checks do not stand in for them.
