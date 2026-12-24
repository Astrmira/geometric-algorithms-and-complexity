# 1419　实点线临界分布的分类与多份近似实现上的幂次计数界

2026-12-24 UTC · 手册第 2 问 · [English article](#english)

<a id="main"></a>

## 结论和范围

对临界 $3/2$ 范数不等式，给出实射影平面上所有两端无原子的关联概率律。确定一份分布之后，进一步确定同一概率模型中**任意固定多份**不等价实坐标的联合分布，甚至包括给定完整行资料后的条件分布。在允许次幂小密度损失和极小误差的有限表上，当各份实坐标在全图上不可统一对应时，任意逐行选取的定次多项式都只能在少一个固定正幂的同行元组上近似为零。

* 连续结论使用 [两次分离读取](972_entropy_of_two_separated_draws_from_the_same_real_line.md)、[加法](973_pairwise_absolute_continuity_for_additive_triples_on_the_real_line.md)、[密度](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md) 及 [Radon 端点](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#radon)，见下文第 2–3 节。
* [保持二次型分布的条件期望](1410_a_markov_operator_preserving_projective_images_of_uniform_measure.md#main)、[多份实坐标](1411_simultaneous_real_flag_coordinates_are_identical_or_jointly_independent.md#main) 及 [条件版本](1415_on_most_rows_the_directions_in_distinct_realizations_are_jointly_uniform.md#main) 给出第 4–5 节的联合分类。
* 第 6–8 节处理 [图权重与平衡](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main)、[误差稳定性](1413_constant_stability_for_flag_errors_and_comparison_with_exact_labels.md#main) 和 [分离](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#main)。证明明确区分对照坐标精确和两份都有误差的情形。
* 第 9–10 节将 [子表相容性](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#separate) 转化为 [原图计数界](1417_a_power_saving_for_arbitrary_polynomial_tests_along_rows_of_multiple_real_charts.md#main)，并给出 [多份实现的例子](1418_arbitrarily_many_inequivalent_real_drawings_on_one_critical_incidence_graph.md#main)。[有理数核验](../experiments/handbook_20261223/critical_real_flags.py) 涵盖若干有限恒等式和例子。

可对 [第二问平面反设的早期表](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) 使用这个定理。尚不能由早期表和后期条带的重用条件推出足够多的不等价实坐标及多项式关系。本篇没有改动 [一般平面弱网上界](1408_joining_records_on_a_vertical_line_improves_the_planar_weak_net_bound.md#main)。

<a id="english"></a>

# Real incidence laws and polynomial tests on near-extremal tables

**Abstract.** We classify diffuse real projective incidence laws satisfying the sharp bilinear inequality with both exponents $3/2$. In isotropic coordinates each law is uniform. A finite collection of such coordinates on the same probability space splits into classes of projectively identical coordinates, with jointly independent representatives. Even after conditioning on the entire line record, the directions in distinct classes are independent and uniform. For finite graphs with subpower losses at the Szemerédi–Trotter scale, we allow small incidence errors and local repetitions. On a common critical subgraph, any bounded-degree relation chosen separately on each row captures a power-saving fraction of the tuples across inequivalent real realizations. We specify the precision and the required global separation.

## 1. Statements

Use unit columns modulo sign in the real projective plane. A flag consists of a point $x$ and a line normal $y$ with $x^\top y=0$. Write $\sigma$ for the rotation invariant probability on directions and $\lambda_0$ for the probability obtained by choosing $x$ uniformly and then $y$ uniformly in $x^\perp$. A projectivity acts by $A$ on points and $A^{-\top}$ on normals, with normalization understood.

**Theorem A.** Let point and line records have joint law $\lambda$ satisfying
$$
                   \mathbb E fg\le \|f\|_{3/2}\|g\|_{3/2}             \tag{1}
$$
for all bounded nonnegative functions of the respective records, using the actual marginals. A flag coordinate consists of one direction from each record, incident almost surely. Assume nonatomic marginals for each coordinate. Each is a projective image of $\lambda_0$. After balancing each by $\mathbb E xx^\top=I/3$, take any finite list and identify coordinates related almost surely by a common orthogonal map. Representatives are jointly independent. Given the entire line record, their conditional point law is the product of the uniform directions on the respective lines. The dual assertion holds as well.

A finite table is a simple bipartite graph of points $p$ and rows $j$. Along a sequence $m\to\infty$ suppose the two sizes $N,J$ are $m^{3+o(1)}$, the number of edges is $m^{4+o(1)}$, the maximum degree is at most $m^{1+o(1)}$ and every rectangle of sizes $u,v$ has
$$
                   e(u,v)\le m^{o(1)}((uv)^{2/3}+u+v).              \tag{2}
$$
All losses are uniform within a table. Call the graph critical if every rectangle of side fractions $a,b$ has edge fraction at most $(ab)^{11/20}$. Section 9 shows how to pass to a critical induced graph preserving the exponents.

In a real chart let the coordinates $(x_p,z_p)$ and $(s_j,q_j)$ have magnitudes at most $B$. Use parameters
$$
        0<\omega\le1,\quad B\ge 2(N+J)/\omega,\quad
        L=1+\log\log(4m),\quad \tau\le B^{-L h_m},\quad h_m\to\infty.
$$
Require $|z_p-s_jx_p-q_j|\le\tau$ on the edges. Each interval of length $\omega$ contains at most $m^{o(1)}$ neighbor abscissae of any row and at most $m^{o(1)}$ neighbor slopes of any point, counting labels. These conditions include exact incidences. Compare the directions $[x_p:z_p:1]$ and $[-s_j:1:-q_j]$ by the sine of the projective angle. For a fixed absolute $C_0$ call two charts separated if no projectivity with both matrix and inverse norms at most $B^{C_0}$ takes one to the other within $B^{C_0 L}\tau$ at every vertex.

**Theorem B.** On a critical graph consider $k$ pairwise separated real charts with common parameters. Put $Z(p)=(x_{1p},\ldots,x_{kp})$. For every row choose an arbitrary nonzero polynomial $P_j$ in $kh$ variables of individual degrees at most $d$, normalized to largest absolute coefficient one. For fixed positive $k,h,d$ there are $C,\beta>0$ depending only on them such that eventually
$$
 \#\{(j,p_1,\ldots,p_h):p_a\sim j\ \text{for all }a,\
              |P_j(Z(p_1),\ldots,Z(p_h))|\le B^{-C}\}
                        \le m^{3+h-\beta}.                          \tag{3}
$$
This holds for a sufficiently large absolute choice of $C_0$. Tuples are ordered, repetitions allowed. The dual version tests slopes in a pencil. There are no restrictions on coefficient heights. For exact input one may enlarge $B$ to treat any fixed finite list of globally inequivalent injective drawings and count exact zeros.

The analytic classification uses [Christ's sharp Radon inequality and extremizer theorem](https://arxiv.org/pdf/1106.0719#page=2). The finite part adapts the truncated weighting, variations, pruning and atomic argument of Sections 1–2 of [the structural proof hosted by Tidor](https://hexagonmath.org/2612.06239v1). [Solymosi and Tidor](https://arxiv.org/pdf/2612.39750#page=2) identify that text as an unverified AI-generated proof. We give the arguments needed here, including the treatment of errors, without assuming its proposed inverse theorem.

## 2. Absolute continuity from a rectangle estimate

We prove an auxiliary result. A real flag law with diffuse marginals $\mu,\nu$ satisfying
$$
          \lambda(A\times B)\le C(\mu(A)\nu(B))^{2/3}                 \tag{4}
$$
is absolutely continuous with respect to $\lambda_0$. Use a generic affine chart with incidence $z=sx+q$. Both $x$ and $s$ have diffuse distributions. Indeed independent distinct points almost surely have different abscissae under a generic projectivity, and two distinct lines almost surely have finite intersection. Apply Fubini to independent draws of points and of lines.

**Trimming.** If there is a singular part restrict to a positive mass on a null set with bounded coordinates. To recover (4) with new marginals, alternately remove endpoints with current marginal density below a small constant relative to the original marginals. The total loss is at most twice that constant, by disjointness on each side. At the decreasing limit the remaining densities are bounded below on the retained sets. Renormalize.

Both conditional laws of $x$ given the line and $s$ given the point are diffuse. For example an atom would give $x=f(\ell)$ on positive mass for a measurable choice, by using one of countably many rational conditional quantiles. Partition $x$ into sets of mass at most $b$ and the lines by the corresponding values of $f$. Summing (4) bounds the probability of agreement by $C b^{1/3}$ by Hölder. Choose $r>0$ so that outside combined marginal loss $1/8$ every interval of length $r$ has conditional mass below $1/40$ on both sides. This follows by diffuseness and boundedness. Alternately remove vertices retaining less than one quarter of their old conditional mass. This costs at most another half in total. After restriction and normalization (4) holds with a finite constant, and the conditional interval masses are below $1/6$.

**Separated pairs.** For any finite point partition and cell $A$ of mass $a>0$, let $u(\ell)=\Pr(A\mid\ell)$. Applying (4) to $A$ and $\{u\ge t\sqrt a\}$ bounds the line measure of this set by $C^3\sqrt a/t^3$ and its conditional mass given $A$ by $C^3/t^2$. Integrating the positive logarithm gives
$$
                H(\mathcal P\mid\ell)\ge H(\mathcal P)/2-O(1) .
$$
The dual estimate also holds. Use mesh $2^{-j}$ in both planes and write $p_j,l_j$ for the entropies. Given a line draw two conditional points with correct marginals, abscissae separated by $r$, and joint density bounded relative to the conditional product. To do this split the conditional law into six equal consecutive parts and use parts separated by at least one intervening part, with a uniform cyclic offset. The mesh values of the two points determine the mesh line within bounded multiplicity. Their joint entropy is thus at least $l_j+2H(p\text{ at mesh }j\mid\ell)-O(1)\ge l_j+p_j-O(1)$, since their conditional mutual information is bounded. The mutual information of the mesh points is at most $p_j-l_j+O(1)$. The dual construction gives the reverse bound. Both mutual informations are bounded. Each separated pair law is therefore absolutely continuous relative to the marginal product. Indeed an event measurable on a mesh of joint mass $a$ and product mass $b$ has $a\log(1/b)\le I+\log 2$ by binary grouping. Approximate a compact null set from outside by such events.

**An additive fact.** Suppose $U+V=W$ with diffuse real marginals and each pair law absolutely continuous relative to the marginal product. Then all marginals have densities. These hypotheses persist on any positive probability event, since the new pair law is supported where both new marginal densities relative to the old ones are positive. We may thus assume toward contradiction that $V$ is supported on a null set.

Write $\alpha_u,\beta_u$ for the conditional laws of $V,W$ given $U=u$. They satisfy $\beta_u=\tau_u\alpha_u$ with $\tau$ translation. By Lusin's theorem on the density sections in separable $L^1$ spaces choose a positive-mass compact set $D$ on which both are continuous in total variation and the first family has diameter below $0.01$. Condition on $U\in D$. On a compact set $E$ of $V$ mass above $0.99$ the new conditional laws $\gamma_v,\delta_v$ of $U,W$ are likewise continuous and $\delta_v=\tau_v\gamma_v$, with $\gamma_v(D)=1$. All variation distances use the supremum over events.

For close $v,v'\in E$ the variation distance of $\gamma_v$ to its translate by $v-v'$ is less than one, using continuity of both conditional laws. Hence small elements of $E-E$ belong to $D-D$. Choose $u_0$ with $\alpha_{u_0}(E)>0.99$ still supported on the null set. Put $\alpha=\alpha_{u_0}$. For $h=u-u'$ with $u,u'\in D$,
$$
 d(\tau_h\alpha,\alpha)\le
  2d(\alpha,\alpha_u)+d(\beta_u,\beta_{u'})+d(\alpha_{u'},\alpha_u).
$$
Thus for small elements of $E-E$ the left side is below $0.05$. Two such shifts have sum in $E-E$ by overlap on $E$. This closed difference set contains arbitrarily small positive elements, hence an interval around zero by taking integer multiples within the allowed radius. Averaging the translates over this interval gives a measure with density at distance below $0.05$ from the singular probability, impossible. Permuting variables and signs proves the fact.

**Three reference lines.** Given a line $\ell$, choose three points $p_1,p_2,p_3$ from alternating sixths, independently given a random cyclic offset. For each point choose another line $M_i$ in its pencil, from the sixth opposite the part containing $\ell$, independently given all the first draws. Each $(p_i,M_i)$ and $(p_i,\ell)$ has the flag law. All point pairs and the pairs $\ell,M_i$ satisfy the separated pair argument.

For distinct $i,j,k$ the law of $(p_i,M_i,p_j,M_j,M_k)$ is absolutely continuous relative to $\lambda\otimes\lambda\otimes\nu$. For the first four variables this follows from the point pair and the bounded conditional densities of the new lines. Given $\ell,p_i,p_j,M_i,M_j$, the remaining point has conditional law bounded by six times the point law given $\ell$. Hence $M_k$ has conditional law bounded by six times its law given $\ell$ alone. This last law is absolutely continuous relative to $\nu$ almost surely. Taking sections proves the assertion.

Consequently, conditional on the three reference lines, each pair of points has density relative to the product of the two original conditional point laws on these lines, and hence relative to the new marginal product. They remain diffuse. The three lines are almost surely distinct. For nonconcurrent lines send them to the coordinate sides. Write the points as $(0,1,t_1),(t_2,0,1),(1,t_3,0)$ outside finitely many exceptions. Collinearity gives $1+t_1t_2t_3=0$. Apply the additive fact to $\log|t_i|$ with suitable signs, and change back on both sign branches. For concurrent lines send their common point to infinity, where collinearity is a linear relation with three nonzero coefficients. In both cases we get densities on the reference lines.

It follows by integration that the original trimmed conditional point law given a line has density along it. The dual argument gives conditional line densities. Starting at a point $(x_0,z_0)$, draw a conditional line, a point on it and a line through this point. The three parameters $(s,x_1,s_1)$ have a density given almost every start. The resulting flag coordinates $(x_1,z_0+s(x_1-x_0),s_1)$ have nonzero absolute Jacobian $|x_1-x_0|$ almost surely. Their law is the trimmed flag law, contradicting the null support. This proves the auxiliary result.

## 3. Sharpness determines one coordinate

Write $x=[z:1]$ with $z\in\mathbb R^2$ and $y=[n:-t]$ with $n$ a unit normal of angle $0\le\theta<\pi$. On flags $z=tn+sn^\perp$. The point, line and flag probabilities for the invariant law are
$$
  \frac{dz}{2\pi(1+|z|^2)^{3/2}},\quad
  \frac{d\theta\,dt}{2\pi(1+t^2)^{3/2}},\quad
  \frac{d\theta\,dt\,ds}{2\pi^2(1+t^2)(1+|z|^2)}.
$$
The last identity uses angular measure along a line. Thus (1) for the invariant law is the planar Radon endpoint inequality for the functions $f(x)/(1+|z|^2)$ and $g(y)/(1+t^2)$. By Christ's Theorems 1.1 and 1.2 the constant function on point directions is extremal and every nonnegative extremizer is proportional to a reciprocal positive quadratic form on the unit sphere. The constant function has conditional mean one, fixing the sharp constant at one.

For real positive definite $S$ put
$$
 F_S(x)=\frac{(\det S)^{1/3}}{x^\top Sx},\qquad
 G_S(y)=F_{S^{-1}}(y),\qquad P_S=F_S^{3/2}.
$$
The normalized positive extremal pairs are precisely $F_S,G_S$. In fact for $S=A^\top A$ the point Jacobian of $A$ is $P_S$. The restriction of $A^{-\top}$ to $x^\perp$ has area factor $|Ax|/|\det A|$, so its angular Jacobian there is this factor divided by $|A^{-\top}y|^2$. The flag Jacobian is $F_S G_S$. Thus the product is a probability density, with marginals $P_S,P_{S^{-1}}$, obtained by applying the inverse projectivity to the invariant law. Uniqueness of the second member also follows by equality in Hölder.

By Section 2, write the density of our flag law as $r$ and the marginal densities as $p,q$. Choose $A=\operatorname{diag}(\delta,1,\delta^{-1})$. The probability with density $F_S G_S$ tends to the mass at $(e_1,e_3)$ as $\delta\downarrow0$, by applying the inverse projectivity to a random flag. Rotate all three kernels by the same Haar rotation. Their integrals against the corresponding densities converge in mean over rotations to the values at the rotated centers. Indeed this holds uniformly for continuous functions, and averaging any rotated probability kernel recovers invariant measure. Apply (1) to the rotated pair and pass to a common almost everywhere convergent subsequence. We obtain $r(x,y)\le p(x)^{2/3}q(y)^{2/3}$ almost everywhere under $\lambda_0$. Integration gives
$$
           1\le\int p^{2/3}q^{2/3}\,d\lambda_0\le1 .
$$
The second inequality uses the sharp invariant bound, extending by truncation. Hence $r=F_S G_S$ for some $S$. In an eigenbasis of $S$, swapping any two coordinates shows that unequal eigenvalues give oppositely ordered unequal diagonal second moments under $P_S$. Thus point isotropy forces the invariant law.

## 4. Conditional operators preserving projective images

Let $X,X'$ be uniform projective point directions. Suppose both conditional expectation operators send the family $P_S$ into itself for $S$ near identity. We prove that $X,X'$ are independent or orthogonally identical.

Write $M f=\mathbb E[f(X)\mid X']$, $q_H(x)=x^\top Hx$ and $V_k$ for the restrictions of even polynomials of degree at most $2k$. Use unique homogeneous representatives of degree $2k$ by multiplying lower terms by powers of $x^\top x$. With positive scalars absorbed into the matrix,
$$
               M(1+t q_H)^{-3/2}=(1+q_{J(t)})^{-3/2}.               \tag{5}
$$
Here $J(0)=0$ and the entries are analytic, since raising the left side to power $-2/3$ defines an analytic function near one in the bounded function norm taking values in $V_1$. Comparing coefficients gives a trace preserving unital linear map $A$ on symmetric matrices with
$$
        M q_H=q_{AH},\qquad M(q_H^k)-q_{AH}^k\in V_{k-1}.            \tag{6}
$$
Indeed any higher term in $J$ leaves at most $k-1$ quadratic forms in that coefficient. Polarization gives invariance of $V_k$, and the reverse operator gives invariance of $W_k=V_k\ominus V_{k-1}$.

Let $B$ be the trace transpose of $A$ and extend complex linearly. Evaluate the polarized fourth-degree identity on $z^\top z=0$. The value of $M(q_H q_K)$ there is
$$
        {\rm tr}(H B(zz^\top))\,{\rm tr}(K B(zz^\top)).
$$
Taking the quadratic monomials, symmetry in all four indices forces all two by two minors of $B(zz^\top)$ to vanish. Its trace is zero since $AI=I$.

In the five-dimensional space of traceless symmetric matrices the projective locus of these rank-one matrices is a rational normal quartic. Indeed the pair products of
$$
                     z=(s^2-t^2,\ \mathrm i(s^2+t^2),\ 2st)
$$
span all binary quartics. If $B$ does not vanish on this curve, its image after removing common factors defines a map to the curve. It cannot be a single point since such a point would be conjugation invariant, giving a real traceless symmetric rank-one matrix. Reading the ratio of adjacent quartic monomials gives a nonconstant rational map of parameters. If its reduced degree is $d$, the coprime quartic monomials in the new parameters have degree $4d\le4$. Hence it is linear in homogeneous parameters, and no factor was removed.

The change acts on the three quadratic coordinates by a matrix $R$ preserving the null conic. Thus $R^\top R$ is scalar by the unique quadratic relation on those coordinates. The induced action commutes with conjugation because $B$ is real. Four distinct conic points form a frame, so $R$ and its conjugate agree projectively. Normalize one nonzero entry and then rescale the real matrix to be orthogonal. Two coprime quartic lists giving the same projective map differ by a constant. Since the curve spans, on traceless matrices $B(H)=c R H R^\top$ for real $c$, including zero.

After rotating a coordinate, (6) on the quotients and invariance give $M|_{W_k}=c^k I$. For $u=x_3^2$ the moments $1/(2j+1)$ give the orthogonal polynomials $35u^2-30u+3$ and $231u^3-315u^2+105u-5$, in $W_2,W_3$ respectively by axial averaging. Thus
$$
\begin{aligned}
 Mu&=cu+(1-c)/3,\\
 M u^2&=c^2u^2+\tfrac67 c(1-c)u+\text{constant},\\
 M u^3&=c^3u^3+\tfrac{15}{11}c^2(1-c)u^2+\text{terms of degree at most one}.
\end{aligned}
$$
In (5) for $q_H=u$, each coefficient inside the power on the right is affine in $u$ by axial symmetry. The first two are $J_1=Mu$ and $J_2=(5/4)(J_1^2-Mu^2)$, with linear coefficient $-5c(1-c)/21$ for $J_2$. Comparing the coefficients of $t^3u^2$ gives
$$
 \left(-\tfrac{35}{16}\tfrac{15}{11}+\tfrac{25}{28}
                         +\tfrac{35}{16}\right)c^2(1-c)
                       =\tfrac{15}{154} c^2(1-c)=0 .
$$
Thus $M$ is averaging or identity on even polynomials. Density proves the assertion.

## 5. Several coordinates

Balance each coordinate by Section 3. For one such flag $(X,Y)$ multiply the full law by $F_S(X)G_S(Y)$. The marginal densities on full records are $P_S(X),P_{S^{-1}}(Y)$. Indeed varying either member of the positive equality pair in every bounded direction of its side gives
$$
        \mathbb E[G_S(Y)\mid\text{point record}]=F_S(X)^{1/2}
$$
and the dual identity. This also shows that the conditional line given the full point record is uniform in the pencil. The span of reciprocal quadratics is dense by taking derivatives at identity, polarizing powers and using even polynomial approximation. A countable dense family suffices. Applying (1) to $fF_S,gG_S$ shows that (1) persists under the changed probability.

For a second flag $(X',Y')$ the changed point law must have density $P_T$ for some $T$ by Section 3, since the measures are equivalent. Thus $\mathbb E[P_S(X)\mid X']=P_T(X')$. Interchange the flags and apply Section 4. If $X'=[OX]$ almost surely, the conditional point laws given the line record force $Y'=[OY]$ by equality of their transformed supports. Otherwise the points are independent and the second point law remains uniform under the tilt. By Section 3 its entire flag remains uniform.

Tilt successively on distinct representatives. All unused flags keep their uniform laws at each step, and equivalence of measures prevents new almost sure identifications. Hence for arbitrary choices
$$
                    \mathbb E\prod_i F_{S_i}(X_i)G_{S_i}(Y_i)=1 .
$$
Independently rotate the concentrating kernels of Section 3 in each factor. Multiply the last identity by any continuous test of the rotated centers and integrate in the rotations. For a fixed observed flag the rotation weighted by its kernel value makes the rotated center approach that flag, since the inverse-rotated observation has the concentrating distribution. Bounded convergence gives equality with the product law for the test. Finally the separate products of the point and line extremizers form an equality pair by independence. Vary the line product in every line-record direction. The resulting conditional identity for the point product determines the product of uniform measures on the lines by the same polynomial approximation. This proves Theorem A.

## 6. Finite weights and balancing

We now use $x,y$ for unit point and line representatives. We first choose a probability on the edges using only the graph such that each edge has mass at most $m^{-4+o(1)}$, each vertex at most $m^{-3+o(1)}$, and
$$
              \mathbb E fg\le\|f\|_{3/2}\|g\|_{3/2}+o(1)             \tag{7}
$$
uniformly over tests with values in $[0,1]$, using actual marginal probabilities $\mu,\nu$.

Maximize $m^{-4}\sum_{p\sim j}a_p c_j$ with both lists nonnegative, at most $b$, of uniform $3/2$ norm at most one on their sides. Call the value $M_b$. We have $M_1=m^{o(1)}$ and $M_b\le m^{o(1)}$ through $b=m^{1/8}$. Indeed group the lists into $[0,1]$ and dyadic levels with upper endpoints $u,v$. Their sizes are $O(N/u^{3/2}),O(J/v^{3/2})$. In (2) the mixed term after multiplication by $uv$ costs at most $m^{4+o(1)}$ per level pair and the linear terms at most $m^{3+1/4+o(1)}$. For each fixed integer $r\ge8$, some two consecutive powers $b,rb$ of $r$ up to $m^{1/r}$ have $M_{rb}\le(1+1/r)M_b$, since otherwise the growth has a fixed positive exponent. Let $r$ tend to infinity sufficiently slowly.

Take maximizers at $b$ and give edges mass $a_p c_j/(m^4M_b)$. Initially use reference measures $\mu_0(p)=a_p^{3/2}/N,\nu_0(j)=c_j^{3/2}/J$. Multiply the maximizing lists by $f,g$ and divide each by the larger of its reference test norm and $1/r$. Testing at $rb$ gives (7) with these reference measures and error $O(1/r)$. Constants force both masses to be $1-O(1/r)$. Taking $g=1$ and $f=(1+t1_A)/(1+t)$ at $t=r^{-1/2}$ and expanding gives $\mu(A)\le\mu_0(A)+O(r^{-1/2})$. Use complements and exchange sides to obtain convergence in total variation. The caps follow from the cutoff and maximum degree. Any joint limit with additional side records satisfies (1) by continuous approximation on the record spaces.

In the original chart each projective strip $|h^\top x|\le B^{-20}$ with unit $h$ contains points carrying at most $m^{3+o(1)}$ edges. Indeed, writing $g=m^{o(1)}$ for the window bound, rows contributing at most $g$ cost at most $gJ$. Every other contributing row has two points separated in abscissa by at least $\omega$, giving an angle sine at least $\omega/(9B^2)$. Projecting onto their span shows its normal is within $O(B^2(B^{-20}+\tau)/\omega)$ of $h$ in projective distance. The slopes of all these rows lie in one window, as reading slopes costs $O(B^2)$. They contribute at most $gN$ further edges. The dual proof uses $q=z-xs$ in the slope-intercept plane. Thus such strips and balls have marginal mass at most $m^{-1+o(1)}$.

Over determinant-one matrices minimize the mean of $\log|Ax|$. If the largest singular value is $M$, the norm is at least $M^{-2}$ everywhere and at least $MB^{-20}$ outside one such strip. The minimum exists and $M\le B^{40}$ eventually by comparison with identity. First variations on the left by traceless symmetric matrices give exact point isotropy. Both matrix norms are bounded by fixed powers of $B$, hence the transformed incidence residual is at most $B^{O(1)}\tau$ on every edge. Applying the inverse maps shows that for an absolute $C_*$ every ball of radius $B^{-C_*}$ in either balanced plane has marginal mass at most $m^{-1+o(1)}$.

## 7. Stability with errors

Suppose a sequence satisfies (7), asymptotic point isotropy and incidence residual tending to zero in mean square. Write $X=xx^\top,Y=yy^\top$. For two charts let $D$ be the square root of the sum of the marginal mean squares of the projective distances. Upon restriction to retained vertices or edges we always use the original masses without renormalizing.

We prove that after deleting vanishing marginal mass, any second chart at $D=o(1)$ can be brought to distance at most a constant times the sum of the two incidence residual norms on retained edges, if the second chart is exact or if the matrix motion
$$
          T(A)=((I-X)Ax,-(I-Y)A^\top y)
$$
has $\|T(A)\|_2\ge c\|A\|_{\rm F}$ for all traceless $A$ on the retained set, with $c>0$ fixed. For an exact comparison it suffices to use the infimum over corrections. Under the lower bound we get an actual correction within $O_c(D)$ of identity. One may specify additional exceptions of vanishing mass before pruning.

**Variations and pruning.** In a joint limit with arbitrary additional side records, (1) applied to $|1+tf|,|1+tg|$ for centered square integrable variables gives
$$
                   \mathbb E fg\le(\mathbb E f^2+\mathbb E g^2)/4 .   \tag{8}
$$
Indeed the product integrates to at least $1+t^2\mathbb E fg$, and each norm has second coefficient the second moment divided by four. With finite absolute third moments the cubic coefficient is the negative third moment divided by twenty-four. Expand $|1+s|^{3/2}$ and use a remainder dominated by the corresponding absolute power. At equality the conditional expectations of $g,f$ given the opposite records are $f/2,g/2$ respectively by varying (8). Equality pairs form a linear space, with identical second mixed moments on the two sides and $\mathbb E f^3+\mathbb E g^3=0$ by using both signs of $t$.

Apply (8) componentwise to $X-I/3,-(Y-\mathbb E Y)$. The total left side is $1/3$ by incidence, and the right side is at most $1/3$, strictly smaller unless $\mathbb E Y=I/3$. Thus
$$
  \mathbb E[Y\mid\text{point record}]=(I-X)/2,\qquad
  \mathbb E[X\mid\text{line record}]=(I-Y)/2 .                       \tag{9}
$$
Recording the finite conditional means as extra data proves that their errors tend to zero in mean square. Indeed their defining identities pass to the limit against every continuous record test.

Take $\theta=2^{-28}$ and $\rho>0$ small enough that $(a/2)^{4/3}\le\theta a/4$ for $0\le a\le2\rho$. Remove zero masses, prescribed exceptions and vertices with conditional errors above $1/100$ in operator norm. Keep removing vertices losing at least one hundredth of their original conditional mass, or both sides of any violation among remaining vertices of
$$
          \lambda(A,B)\le\theta a,\qquad a=\mu(A)+\nu(B)\le\rho.      \tag{10}
$$
For combined deleted mass $z$ the deleted internal mass is at least $\theta(z-o(1))$ by disjoint charging. For $z\le2\rho$ it is at most $\theta z/4+o(1)$ by (7). Thus $z=o(1)$ within this range. A batch adds at most $\rho$ and a single vertex at most one hundred times the prior mass, so the range cannot be crossed.

**Compactness of normalized differences.** Take comparisons at distances $t=D\downarrow0$ with residual sum $o(t)$. Choose signs and write
$$
      \hat x=\alpha x+t u,\quad\hat y=\gamma y+t v,\quad
       u\perp x,\quad v\perp y,\quad\alpha,\gamma\ge0 .
$$
The velocities, extended by zero, have combined norm one. On retained edges put $e=(|y^\top x|+|\hat y^\top\hat x|)/t$ and set $e=0$ elsewhere. Then
$$
              |y^\top u|\le |v|+e,\qquad |v^\top x|\le |u|+e.
$$
For example $|y^\top\hat x|\le d(y,\hat y)+|\hat y^\top\hat x|$. For a nonzero $u$ at a retained point the original conditional second moment of $y^\top u$ is at least $0.49|u|^2$. Thus retained neighbors detecting at least half its length have original conditional mass at least $1/5$. Apply the same argument on the other side.

Let $q(R)=\mu(|u|>R)+\nu(|v|>R)$. For each such detected edge the other length exceeds $R/4$ or $e>R/4$. For $R$ large, $q(R/4)\le16/R^2\le\rho$, and (10) gives
$$
                   q(R)\le10\theta q(R/4)+10\Pr(e>R/4).
$$
Integrating against $2R\,dR$ above $K$ bounds the integral by $160\theta$ times its value above $K/4$ plus $160\mathbb E e^2$. Take upper limits and then $K\to\infty$. This proves uniform integrability of squares. The limiting tail recursion holds at continuity points and extends by right continuity. Since $4^6\,10\theta<1$, the limit has a finite sixth moment. It has unit combined norm and satisfies $y^\top u+v^\top x=0$, by expanding the second incidence condition and using $t v^\top u\to0$ in probability.

**The limiting motion.** Subtract the orthogonal projection onto the matrix motions in the limit and normalize any nonzero remainder. This preserves the tangent equation by exact incidence. Denote the remainder again by $u,v$. Let $F=ux^\top,G=-yv^\top$. Orthogonality gives $\mathbb E F=-\mathbb E G=M$. By (9) on the augmented records,
$$
   \mathbb E\langle F,G\rangle=\mathbb E(y^\top u)^2
               =\tfrac12\mathbb E|u|^2=\tfrac12\mathbb E|v|^2=1/4 .
$$
Applying (8) to centered components gives $1/4+\|M\|_{\rm F}^2\le(1-2\|M\|_{\rm F}^2)/4$. Hence both means vanish and each component pair attains equality. Polarize the cubic identity with one component of $(X-I/3,-(Y-I/3))$ and two components of $(F,G)$. Equal second mixed moments cancel the centering terms, giving
$$
                        \mathbb E X\otimes F\otimes F
                             =\mathbb E Y\otimes G\otimes G.
$$
Contract by $A\otimes B\otimes C\mapsto {\rm tr}(C^\top AB)$. The left side is zero by $XF=0$, and the right side is one half by $YG=G$. This contradiction proves that the original limiting motion is $T(A)$ for a fixed traceless $A$.

**Correcting the comparison.** Uniform integrability transfers approximation by $T(A)$ in mean square to the finite tables. The radial error $(1-\alpha)/t$ tends to zero in probability and is dominated by $|u|$, hence tends to zero in mean square. The same holds for $\gamma$. Applying $\exp(-tA)$ to the second chart therefore reduces distance to $o(t)$ by uniform first-order expansion.

For an exact second chart every projective correction keeps it exact. If the desired bound failed, start within twice the positive infimum distance with residual of smaller order than that infimum. The improvement just proved is impossible. Under the lower singular bound the limiting matrix has norm at most $1/c$. Sequential contradiction gives a uniform half-distance reduction using $\|A\|_{\rm F}\le2/c$ whenever $0<t<\delta$ and the current residual sum is below $t/K$, for sufficiently large fixed $K$ and small fixed $\delta$. Indeed otherwise take $K\to\infty,\delta\to0$ along progressively later failures. Repeat the reduction until the condition fails. The total step length is at most $2D$, so both the correcting product and its inverse have norm at most $\exp(4D/c)$ and differ from identity by at most $\exp(4D/c)-1$. The second residual grows at most by the condition number since unnormalized pairings are invariant. This gives the constant estimate upon termination. In the infinite case the product and inverse converge and the final distance is zero.

## 8. Balanced limits and separation

We exclude atoms, using Section 7 to allow both repetitions and approximation. Take a subsequential limit of the weighted balanced incidences. If $x_0$ is a point atom, remove all line atoms from its pencil. Partition the remaining pencil into sets of line mass at most $b$. For each part take the points different from $x_0$ whose join with $x_0$ belongs to it. Their combined probability on the corresponding parts is at most $b^{1/3}$ by (4) with constant one and Hölder. Hence the remaining pencil has mass zero, since a deterministic conditional point would contradict (9). Dualizing, the two sets of atoms have equal mass $a$ and joint mass $a$. Thus $a\le a^{4/3}$ and any atom forces pure atomicity.

In that case use finite lists of atoms with masses tending to one. For each list take disjoint small neighborhoods on each side with null boundaries, such that for nonincident centers the inner product stays bounded away from zero on the corresponding product. Pass through the lists slowly enough that the omitted masses tend to zero, radii tend to zero, each list has length at most $m^{1/4}$, and every retained incidence has incident centers. Replacing labels by centers gives exact labels close in mean square. Begin Section 7 pruning with uncovered vertices removed. The exact comparison has projective distance infimum at most $B^{O(1)}\tau$. Yet under any projectivity the image point centers have at most $m^{1/4}$ distinct locations. By Section 6 the balls of radius $B^{-C_*}$ at these locations cover original marginal mass at most $m^{-3/4+o(1)}$. This gives distance at least $B^{-C_*}/2$, impossible.

Theorem A now identifies every balanced limit. In particular for a traceless matrix $A=S+K$ with symmetric and skew parts,
$$
 \int|(I-xx^\top)Ax|^2\,d\sigma(x)
                  =\tfrac15\|S\|_{\rm F}^2+\tfrac13\|K\|_{\rm F}^2 ,
$$
by the fourth moments $1/5$ and $1/15$ for $x_1^4,x_1^2x_2^2$. Convergence is uniform on the matrix unit sphere and loss of vanishing mass is harmless. Including both sides gives the bound $c=1/2$ in Section 7.

Take a joint limit for a fixed number of charts. If two are orthogonally identical in the limit, align them first by that orthogonal map. Their distance tends to zero. Prune simultaneously for all charts, also removing marginal masses below $m^{-6}$ at the start. Section 7 gives a bounded correction to distance $B^{O(1)}\tau$. Hence every retained label has error at most $m^3 B^{O(1)}\tau$. Undoing the balancing matrices still leaves both matrix norms and the error multiplier bounded by fixed absolute powers of $B$. The retained vertices number at least $m^{3-o(1)}$ by the marginal caps. The alternative in Theorem A is joint independence across the distinct classes.

## 9. Propagation through a critical graph

For completeness, maximize the edge fraction divided by $(ab)^{3/5}$ among rectangles with $ab\ge m^{-1/8}$. By (2) the maximizing side and edge fractions are $m^{-o(1)}$ or larger, as the quotient is at most $m^{o(1)}(ab)^{1/15}$ there. The maximizing rectangle is critical. Subrectangles above the original cutoff satisfy the stronger exponent $3/5$ by maximality. Below the cutoff the maximum degree and (2) give an upper bound $m^{o(1)}(ab)^{3/5}$ on original edge fraction. In fact for $a\le b$ use
$$
             \min(a,b/m)\le a^{2/5}(b/m)^{3/5}
                      \le m^{o(1)}(ab)^{3/5}
$$
since nonempty sides have fractions at least $m^{-3-o(1)}$. Renormalizing costs only subpower factors, absorbed by lowering the exponent to $p=11/20$.

In a critical graph each minimum degree is at least $p$ times the side average by deleting one vertex. Starting with $m^{3-o(1)}$ known vertices, in each simultaneous round add all vertices with more than $g$ known neighbors. For current known fractions $a,b$ and new ones $a',b'$ the minimum degree and rectangle estimates give
$$
           pa\le(ab')^p+m^{-1+o(1)},\qquad
           pb\le(a'b)^p+m^{-1+o(1)}.
$$
The error counts edges from known vertices to opposite vertices still unknown. The larger fraction $w$ thus grows at least to a constant times $w^{1/p-1}$ until reaching a fixed positive fraction, in $O(L)$ rounds by taking logarithms. With $z=(a+b)/2$ in a compact subinterval of $(0,1)$, the crossing fraction is at least $1-z^{2p}-(1-z)^{2p}$, bounded below. All but vanishing crossing mass reaches new vertices, giving a fixed increment by the rectangle bound. Finally $(p/2)(1-b')\le((1-a)(1-b'))^p$ and the dual inequality hold, since each vertex still unknown had at most $g$ known neighbors. Once small enough, the larger unknown fraction decays at least as fast as a constant times its power $p/(1-p)>1$. Another $O(L)$ rounds give full coverage.

A fixed projectivity with norms bounded by $B^{C'}$ matching the initial labels up to $e$ therefore matches the entire graph within $B^{O_{C'}(L)}(e+\tau)$. Indeed use two known neighbors separated in the reference chart by $\omega$ in abscissa or slope. Their reference directions have angle sine at least $\omega/(9B^2)$. Both target directions pair with them to within the current error plus $O(B^{2C'}\tau)$, by normalization and the condition number. Projecting onto their span costs $O(B^2/\omega)$ in each round. No separation of the two chosen neighbors in the other chart is needed.

Retain any $m^{4-o(1)}$ edges and reweight from scratch. This subgraph still has the size and degree hypotheses and (2) after omitting isolated vertices. The original $B$ still suffices. Any identification in a joint balanced limit gives the initial agreement in Section 8 on $m^{3-o(1)}$ labels. Propagating on the original critical graph contradicts separation for a sufficiently large absolute $C_0$. Thus for pairwise separated charts the joint balanced limit on every such subgraph is a product, with the conditional assertion of Theorem A.

## 10. Counting the tests

Suppose first that $h=1$ and $m^{4-o(1)}$ incidences pass the test. Retain just these edges and use Section 9. On each row choose orthonormal axes on each balanced supporting plane. In chart $i$ the original parametrization
$$
                     (a,b)\mapsto (a,s_{ij}a+q_{ij}b,b)
$$
followed by balancing and reading these axes is an invertible binary linear map $M_i$. Both norms are bounded by $B^{C_1}$ for an absolute constant. Homogenize $P_j$ to degree $d$ in each binary pair and substitute $M_i^{-1}$ in the respective variables. The coefficient norm of the result is between $B^{-C_2}$ and $B^{C_2}$ for $C_2$ depending on $k,d$, by applying the substitution and its inverse.

Place each point exactly on the row at its given abscissa. Evaluating on the resulting unit directions changes the original value by factors $\|M_i(x_{ip},1)\|^{-d}$, of product at most $B^{kdC_1}$. The actual directions after projecting onto the balanced planes differ from these by $B^{O(1)}\tau$ up to signs. After coefficient normalization the forms have bounded derivatives on unit balls. Thus their absolute values tend to zero on all retained edges if $C>C_2+kdC_1+1$.

Record the axes and the normalized forms on the line side before taking the joint limit. These are compact data. Absolute evaluation is continuous at every limiting incidence, as projection onto the supporting plane is nonzero there. The conditional point directions are independent uniform directions by Theorem A. Any limiting form is nonzero and multihomogeneous, hence vanishes on a set of product measure zero by dehomogenizing in all variables. This contradicts vanishing on the limiting law. There is a uniform positive power saving, since otherwise one could select failures with size and degree exponent losses below $1/r$, window multiplicity at most $m^{1/r}$, $h_m\ge r$ and count above $m^{4-1/r}$ as $r\to\infty$.

For longer tuples choose a coefficient polynomial in the first $h-1$ inputs with a coefficient of absolute value one. Use induction on prefixes where this polynomial is below the preceding threshold, paying one maximum degree. For the remaining prefixes specialize and normalize the polynomial in the final input. The threshold exponents add. Number the neighbors on each row arbitrarily. Fixing all prefix indices leaves one test per row, using constant one at inapplicable rows. Apply the single-input bound for each of at most $m^{h-1+o(1)}$ index choices. This proves (3). Dualize by writing $q=z-xs$ to finish Theorem B.

For example the corresponding cross-ratios of four points in the charts avoid any normalized bounded-degree relation chosen on each row up to this precision except for at most $m^{7-\beta}$ tuples. Clearing denominators after substitution is an injective linear operation on a fixed finite-dimensional coefficient space since the cross-ratios have independent variables and ranges containing intervals. Its coefficient lower bound follows by compactness. The denominators have polynomial bounds in $B$, and zero denominators can be counted separately by (3).

## 11. Examples and scope

A number field grid, following the construction principle of Solymosi and Tidor, shows that arbitrarily many distinct classes can occur. For fixed $k\ge2$ the polynomial $\prod_{i=1}^k(T-6i)-2$ is Eisenstein at two and has a real root at distance less than one from each $6i$ by opposite signs at the endpoints. In the power basis of the ring generated by one root, take coefficient boxes of side $H$ for slopes and abscissae, side $H^2$ for intercepts, and absolute coefficient bound $C_k H^2$ for ordinates. The fixed multiplication table accommodates every prescribed ordinate. With $m=H^k$ this gives $m^4$ flags, maximum degree at most $m$ and both vertex counts comparable to $m^3$. The ordinary [Szemerédi–Trotter theorem](https://trotter.math.gatech.edu/papers/38.pdf#page=1) supplies (2). The nonzero integer norm of any abscissa or slope difference gives a common inverse polynomial separation since its other images are $O_k(H)$.

For two distinct embeddings, matching points under a fixed projectivity forces a nonzero coordinate of the polynomial cross product of their representatives after applying that projectivity to one. Indeed the two embedded values of each variable are independently assignable over the real coefficient space using the first two basis elements. A nonzero polynomial of degree at most two vanishes on at most a $2/H$ fraction of the box by induction on the variables. Thus at most $O_k(m^{3-1/k})$ points match, even before the critical restriction. All $k$ charts remain inequivalent. Choosing $H$ sufficiently large at successive $k$ gives an unbounded number of classes with subpower losses.

The planar convex weak-net obstruction in [Note 1347](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1347_projective_projections_and_additive_energy_in_near_incidence_tables.md) provides an early graph satisfying the finite assumptions after critical restriction. The results here do not show that the later bands produce multiple separated charts and enough passing tests. That implication would be additional geometric information. The weak-net exponent remains open.
