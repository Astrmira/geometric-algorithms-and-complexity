# 362　随机扰动前若干坐标，最后一个坐标任意

2026-12-17 · [English proof](#english) · [平面估计](361_near_linear_weak_nets_after_horizontal_perturbations.md#main) · [截面传递](279_planar_transfer_for_weak_nets_in_every_dimension.md#one-net)

<a id="main"></a>

## 1　高维结论

固定整数 $d\ge3$，写 $a=d-2$。输入为 $n$ 个标号
$$
                  (z_u,x_u,y_u)\in[0,1]^a\times[0,1]\times\mathbb R.
$$
假定所有 $z,x$ 的每个标量坐标在给定其余全部 $z,x$ 后，条件分布几乎处处有密度上界 $\Lambda\ge1$。这里不对 $y$ 作条件化。

**定理 1。** 给定 $A>0$、$R\ge2$，以至少 $1-R^{-A}$ 的概率，任意选取全部 $y$ 后，均有大小至多
$$
            \boxed{ C_{d,A} R^{d-1}\log^3(2R)\log^2(2R\Lambda) }     \tag{1}
$$
的弱 $1/R$ 网，作用于全部凸集。特别地，前 $d-1$ 个坐标各自独立接受逆多项式幅度的均匀扰动，初始值在单位盒内时，代价为 $O(R^{d-1}\log^5(2R))$，常数还依赖幅度中的固定次数。最后一坐标可以在看完其余坐标后选择。

难点在于固定锚元组后，一个输入标号对截点横坐标的贡献可能趋于零。需要在锚元组上同时处理几何退化与概率例外。

## 2　预先控制低秩附近的质量

置 $T=2R\Lambda$。沿用 [279 第 2、4 节](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu) 的分块，记其中的固定参数为 $b,L_0,h=b/(4L_0)$，选得 $h\ge2$ 且 $b h^{-(a+1)}\le1/2$。令 $c>0$ 为[该篇式 (2)](279_planar_transfer_for_weak_nets_in_every_dimension.md#one-net)中的乘积密度下界，必要时减小使 $c\le1/2$。以下常数可依赖这些固定量。若 $n\le C_{d,A}'R^{a+1}$，直接取全表。只需处理充分大的 $R$。

取 $\delta=T^{-D}$，$D$ 为充分大的固定数。除概率至多 $R^{-A}/2$ 外，每个仿射超平面的闭 $\delta$ 邻域含有少于
$$
                         \frac{c n}{4a R^{a+1}}                    \tag{2}
$$
个 $z$ 标号。为证此点，对与单位盒相遇的这类邻域，把法向量的最大绝对分量归一为一，保持该分量不动，将其他分量与常数项按步长 $\delta$ 取整。原邻域在盒内被所得 $O_d(\delta^{-a})$ 条带之一覆盖，带的方程误差至多 $C_d\delta$。固定一带及 $q$ 个不同标号，每个标号只对该最大分量作条件化，逐次积分给出同时命中的概率至多 $(2C_d\Lambda\delta)^q$。取 $q$ 为 (2) 的上整，总概率至多
$$
       O_d(\delta^{-a})(2e C_d\Lambda\delta n/q)^q .
$$
由于 $n/q\le 4a R^{a+1}/c$，可先取 $D$ 足够大，再取 $C_{d,A}'$ 使 $q$ 有足够大的常数下界，得到所需概率。投影点另以概率一处于一般位置，因为全体标量有联合密度。逐个对不同坐标应用条件密度界即可在每个长方盒上得到联合概率的体积上界。

<a id="anchors"></a>

## 3　递归树中的可用锚元组

只看 $z$，预定 279 的分块树、各节点的常数个中心 $v$ 及截平面 $H=\{z=v\}$。可用固定的可测选择，例如先按有限顺序定块名单，再对余下固定规模的半代数条件作可测选择。深度 $j$ 的节点内参数为 $r=R/h^j\ge1$，表长为 $n'$。从根开始传递绝对门槛 $k_j=n/(R L_0^j)$，小于 $k_j$ 的节点省去。这样保留的节点满足
$$
       n'\ge n/(R L_0^j)\quad(j\ge0),\qquad
       n'/r^a\ge n/R^{a+1}.
                                                                    \tag{3}
$$
使用相对参数 $r$ 时，只须覆盖含至少 $k_j$ 项的凸包，因为 $n'\le 4^j n/b^j$ 给出 $n'/r\le k_j$。若使用 279 的第二项分支，先对恰含 $\lceil k_j\rceil$ 个指定标号的子表应用其分块证明。落入第一项的门槛为 $\lceil k_j\rceil/L_0\ge k_{j+1}$。第二式用 $h^a/L_0\ge1$。当下一层 $r<1$，子块大小小于其绝对门槛。

固定一个中心。对节点内的 $a$ 个有序锚位置，逐次检查 $z_{u_i}-v$ 到此前向量张成空间的距离是否大于 $\delta$。任一步失败的选择数至多为 (2)，因为相应仿射子空间包含在一个超平面中。结合 (3)，失败元组至多占 $c/(4r^a)$。通过检查的锚元组满足
$$
             |\det(z_{u_1}-v,\ldots,z_{u_a}-v)|\ge\delta^a.
$$
在加入另一标号 $u$ 后若按 279 的定义横截，$u$ 的重心系数 $\lambda_u$ 等于上式行列式绝对值除以整个投影单形的体积行列式绝对值。后者至多 $a!$，所以 $\lambda_u\ge\delta^a/a!$。

## 4　先排除少量坏表，后选强网

给定全部 $z$ 和某个通过检查的锚元组的横坐标。其截面表对每个可横截的末标号 $u$ 记录一个点，横坐标为
$$
                          \lambda_u x_u+\beta_u ,
$$
其中 $\lambda_u,\beta_u$ 已固定，末标号与锚标号不同。各新横坐标在 $[0,1]$ 中，对其余新横坐标的条件密度上界为 $a!\Lambda\delta^{-a}$。这是先给定原来的其余全部坐标，再利用正的固定缩放并取条件期望的结果。

对这张表用平面参数 $r/c$。对任意固定 $E>0$，除概率至多 $R^{-E}$ 外，全部末坐标选法同时有上界
$$
                      O_{d,A,E}\big(r\log^2(2R)\log^2 T\big).       \tag{4}
$$
这里可把[361 第 3 节](361_near_linear_weak_nets_after_horizontal_perturbations.md#probability) 的失败参数与局部网参数分开。取 $T'=2(R/c)a!\Lambda\delta^{-a}$，精度为 $(T')^{-100}$。该篇式 (3) 的并界仍成立，因为 $s\le(r/c)^5\le(R/c)^5$，且 $n_{\rm sec}/q\le(r/c)^6$，$n_{\rm sec}$ 是本张截面表长。把常数取到失败概率至多 $R^{-E}$。若精度的档数超过 $r/c$，则 $r=O_d(\log T)$，直接用一般平面上界也给出 (4)。空表自动通过。

对通过检查的元组，取这些仅依赖横坐标的失败事件。给定 $z$ 后，其失败元组数的期望至多为 $(n')^a R^{-E}$。由 Markov 不等式，失败比例超过 $c/(4r^a)$ 的概率至多 $4r^aR^{-E}/c$。树有 $R^{O_d(1)}$ 个节点，每节点中心和位置选择数有常数上界，取 $E$ 充分大，合计失败概率至多 $R^{-A}/2$。这里没有对全部 $(n')^a$ 张表取概率并界。

在成功事件上给定任意 $y$。每个待处理的 $S$ 若走截面分支，[279 式 (2)](279_planar_transfer_for_weak_nets_in_every_dimension.md#one-net) 给出至少 $c(n'/r)^a$ 个落在有界复杂度半代数集中的锚元组，且每个这样的锚选择都能配同一批至少 $c n'/r$ 个末标号。删去两类坏锚，剩余至少 $(c/2)(n'/r)^a$ 个。只在好锚上作强网，取 $O_d(r^a\log(2r))$ 个锚，对每个作 (4) 的平面弱网即可。所有末标号的截点都在目标凸包内，且截面表长至多 $n'$。

每节点费用至多 $O_{d,A}(r^{a+1}\log^3(2R)\log^2 T)$，表长或绝对门槛有界时可取全部标号。由 $b h^{-(a+1)}\le1/2$ 求和得到 (1)。$\square$

<a id="english"></a>

## English proof

Fix $d\ge3$, $a=d-2$. Write the labels as $(z_u,x_u,y_u)\in[0,1]^a\times[0,1]\times\mathbb R$. Assume each scalar among all the $z,x$ coordinates conditional on all the others has density at most $\Lambda\ge1$ almost surely. We claim (1) with probability at least $1-R^{-A}$ for any fixed $A>0$, simultaneously for all choices of the last coordinates. Independent uniform perturbations of inverse polynomial amplitude in the first $d-1$ coordinates of an initial unit box give $O(R^{d-1}\log^5(2R))$ after rescaling.

Let $T=2R\Lambda$ and use the constants of [279, Sections 2 and 4](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu), writing $h=b/(4L_0)$ with $h\ge2$ and $b h^{-(a+1)}\le1/2$. Let $c\le1/2$ be a fixed lower bound for the product densities in [279, (2)](279_planar_transfer_for_weak_nets_in_every_dimension.md#one-net). Take all labels if $n\le C'_{d,A} R^{a+1}$. It suffices to treat large $R$.

Take $\delta=T^{-D}$ for a large fixed $D$. Except with probability at most $R^{-A}/2$, every closed $\delta$-neighborhood of an affine hyperplane contains fewer than (2) projected labels $z_u$. Indeed, normalize a largest absolute normal component to have magnitude one. Keeping it fixed and rounding the remaining components and intercept to a grid of step $\delta$ covers every such neighborhood meeting the box by one of $O_d(\delta^{-a})$ strips of equation tolerance $C_d\delta$. For any $q$ distinct labels, condition successively on all coordinates other than the selected scalar of each label. Their joint probability of hitting a fixed strip is at most $(2C_d\Lambda\delta)^q$. With $q$ the ceiling of (2), the union bound gives $O_d(\delta^{-a})(2e C_d\Lambda\delta n/q)^q$. Use $n/q\le 4aR^{a+1}/c$, first choosing $D$ large and then $C'_{d,A}$ large enough to give a sufficiently large constant lower bound on $q$. General position of the projected points holds almost surely, since iterating the scalar conditional bounds on boxes gives absolute continuity of the joint law.

Use $z$ alone to fix the partition tree and its bounded number of centers $v$ and planes $\{z=v\}$ per node, as in 279. Measurable choices suffice, for example choosing block lists in a fixed finite order and using semialgebraic selection for the remaining parameters. At depth $j$ use $r=R/h^j$ and pass the absolute threshold $k_j=n/(R L_0^j)$, omitting nodes shorter than $k_j$. Each remaining length $n'$ satisfies (3) by $h^a\ge L_0$. Also $n'\le(4/b)^j n$ gives $n'/r\le k_j$. Apply the menu argument to subsets of exactly $\lceil k_j\rceil$ labels. The block alternative supplies at least $\lceil k_j\rceil/L_0\ge k_{j+1}$ labels in a child. When the next parameter is less than one no child reaches this threshold.

For each center check the $a$ ordered anchors successively, requiring $z_{u_i}-v$ to have distance greater than $\delta$ from the span of previous vectors. Failure at any step has fewer than (2) choices, since the affine subspace lies in some hyperplane. By (3) at most a $c/(4r^a)$ fraction of tuples fail. For each passing tuple the absolute determinant of the $a$ vectors is at least $\delta^a$. When a last label $u$ completes a transversal, its barycentric coefficient $\lambda_u$ is this determinant divided by the absolute volume determinant of the projected simplex, hence at least $\delta^a/a!$.

Condition on $z$ and the abscissae of the anchors of a passing tuple. Each transversal last label, distinct from the anchors, yields a section abscissa $\lambda_u x_u+\beta_u$ with fixed coefficients. The conditional density given the other section abscissae is at most $a!\Lambda\delta^{-a}$ by fixed positive scaling followed by conditional expectation. Use planar parameter $r/c$. For any fixed $E>0$ the cost (4) suffices simultaneously for all last coordinates except with probability at most $R^{-E}$. To see this, use [361, Section 3](361_near_linear_weak_nets_after_horizontal_perturbations.md#probability) with $T'=2(R/c)a!\Lambda\delta^{-a}$ and precision $(T')^{-100}$. Its union bound uses $s\le(r/c)^5\le(R/c)^5$ and section length divided by the count threshold at most $(r/c)^6$. Choose its constant to give failure probability at most $R^{-E}$. If the bin count exceeds $r/c$, then $r=O_d(\log T)$ and the general planar bound suffices. Empty tables pass automatically.

Conditionally on $z$, the expected number of passing tuples with a failed planar estimate is at most $(n')^aR^{-E}$. By Markov's inequality a fraction greater than $c/(4r^a)$ fails with probability at most $4r^aR^{-E}/c$. There are polynomially many nodes in $R$ and boundedly many choices per node. Taking $E$ large makes the overall failure probability in this step at most $R^{-A}/2$. This does not require a union bound over the potentially unbounded number of anchor tuples.

Now prescribe arbitrary last coordinates. For each subset reaching the section alternative, [279, (2)](279_planar_transfer_for_weak_nets_in_every_dimension.md#one-net) gives a bounded-complexity semialgebraic set containing at least $c(n'/r)^a$ anchor tuples, each working with the same set of at least $cn'/r$ last labels. At least $(c/2)(n'/r)^a$ anchors remain after the two exclusions. Take a strong net on the good anchors only, of size $O_d(r^a\log(2r))$, and for each selected tuple use the planar net in (4). The section points from the specified last labels lie in the target hull and the section list has length at most $n'$. The cost per node is $O_{d,A}(r^{a+1}\log^3(2R)\log^2 T)$, using all labels for bounded lengths or bounded absolute thresholds. Summing by $b h^{-(a+1)}\le1/2$ proves (1). $\square$
