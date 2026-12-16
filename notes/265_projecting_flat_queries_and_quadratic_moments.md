# 265　低维查询的同时投影与一般凸集弱网的维数界

2026-12-17 · [English proof](#english) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [平面分方向的构造](264_dyadic_directions_in_a_planar_weak_net.md)

<a id="main"></a>

## 1　可用维数由每条查询决定

**定理 1。** 固定 $s\ge1$，只要 $d\ge d_s=\binom{s+2}{2}$，就有
$$
                     f_d(R)=\Omega_s(R^{1+s/2}).                     \tag{1}
$$
这里 $f_d(R)$ 表示在 $\mathbb R^d$ 中对所有凸集作弱 $1/R$ 网的最坏最小规模。可取一般位置整点。相应的首几个充分维数为

| $s$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| 这里的 $d_s$ | 3 | 6 | 10 | 15 | 21 | 28 |
| [Bhore–Browne–Zheng，定理 4](https://arxiv.org/pdf/2610.40982#page=10) 的维数 | 3 | 7 | 12 | 18 | 25 | 33 |
| 下界指数 | $3/2$ | $2$ | $5/2$ | $3$ | $7/2$ | $4$ |

保留该文的网格、富超平面及子集凸包。先保留全部一二阶矩，以便由二阶矩恢复支撑仿射空间。再对**所有查询一起**做一次一般位置投影，控制一处刺点在投影前需要多少个原像。这里不声称这些充分维数必要，也未确定第 2 问的紧阶。

<a id="transfer"></a>

## 2　每个刺点所需原像的余维总和

**引理 2。** 设 $\mathcal A$ 是 $\mathbb R^m$ 中有限个维数小于 $d$ 的仿射空间，$m\ge d$。对一般线性映射 $T:\mathbb R^m\to\mathbb R^d$，$T$ 在每个 $A$ 上单射。对每个 $z\in\mathbb R^d$，从经过 $z$ 的各个 $T(A)$ 中任选一批，使 $z$ 在所取各 $A$ 上的唯一原像 $x_A$ 两两不同。则
$$
                        \sum_A (d-\dim A)\le d .                      \tag{2}
$$
因而至多有 $d$ 个不同原像。映射 $T$ 可在任意给定的非空开集内选择。

**证明。** 写 $A=a_A+V_A$，给 $V_A$ 选列基矩阵 $B_A$。对每个子族考察关于 $y,t_A$ 的联立线性方程
$$
                      y-TB_A t_A=T a_A\quad(\text{各 } A).           \tag{3}
$$
在全体映射中取一个开稠密集，使每个 $T B_A$ 满列秩，每个子族的系数矩阵及增广矩阵都取各自最大秩。只需避开有限个非零子式的零集，故可以同时做到。

固定这样的 $T$ 和题中的一批 $A$。在 $T$ 处用 $y=z$ 和对应的 $t_A$ 解 (3)。对任意矩阵 $S$，在 $T+\epsilon S$ 处可将这个指定解沿 $\epsilon$ 可微延拓。确实，两秩在邻域内恒等且不变。沿用原来的非零主元子式，保留全部自由变量在原解的值，主元变量可由有理式给出。

若 $u_A\perp TV_A$，对 (3) 求导后左乘 $u_A^\top$，得到
$$
                         u_A^\top y'=u_A^\top S x_A .
$$
因此，对任何满足 $\sum_A u_A=0$ 的一批法向量都有
$$
                   \sum_A u_A x_A^\top=0,                            \tag{4}
$$
因为方向 $S$ 任意。若法空间之和不是直和，取支撑最小的非零关系 $\sum_A u_A=0$，丢弃零项。所涉向量的线性关系空间恰为一维，否则可消去其中一项。(4) 的每一列都是一个关系，故每个坐标上各 $x_A$ 都相同，矛盾。法空间直和的维数即 (2) 的左边。证毕。

这一论证与线性子空间的一般截面秩公式相关。参见 [Raz–Wigderson 对 Lovász 公式的表述及证明，第 5 节](https://www.math.ias.edu/~avi/PUBLICATIONS/RazWi2019.pdf#page=18)。这里直接对仿射联立系统求导，保留给定公共点的实际原像。

**推论 3。** 有限非空集合族 $\mathcal C$ 的每个成员若位于某个维数不超过 $a<d$ 的仿射空间中，记 $\tau$ 为允许在环境空间任意选点的横截数，则
$$
 \tau(T\mathcal C)\le\tau(\mathcal C)\le
 \left\lfloor\frac{d}{d-a}\right\rfloor \tau(T\mathcal C).
$$
右侧对每个投影刺点收集其在实际命中集合上的不同原像，应用 (2)。左侧直接投影。原像落在对应原集合内，因为只对已被命中的投影集合取原像。再将有限样本的所有单点加入引理 2，投影在样本上也单射，故质量门槛保持。这里若某个投影查询多含样本，只会使它更重。

## 3　齐次矩与共同支撑

令 $q$ 为偶数，$[q]=\{1,\ldots,q\}$。在 $\mathbb R^{s+1}$ 取
$$
 G=[q]^s\times[(s+1)q^2],\qquad
 H_{a,b}=\{(x,y):y=a\cdot x+b\},\quad a\in[q]^s,\ b\in[q^2].
$$
有 $q^{s+2}$ 张超平面，每张上恰有 $q^s$ 个格点。记 $u(p)=(1,p)^\top$，将 $p$ 提升为 $u(p)u(p)^\top$，视为对称矩阵空间中首个对角元为 1 的仿射空间内的点。每个 $H$ 上取每一批恰好 $q^s/2$ 个格点的提升像的凸包作查询。

对一个命中某条查询的矩阵 $Z$，记
$$
                   E_Z=\{p:u(p)\in\operatorname{im} Z\}.
$$
任何正系数表示 $Z=\sum_i\lambda_i u(p_i)u(p_i)^\top$ 的支撑都张成同一仿射空间 $E_Z$。这是因为 $v^\top Z v=\sum_i\lambda_i(v^\top u(p_i))^2$，核正好是各 $u(p_i)$ 的共同正交补。因此凡被 $Z$ 刺中的查询，其来源超平面必包含 $E_Z$，其选定子集必交 $G\cap E_Z$。

设 $\dim E_Z=k$，则某个来源 $H$ 是图像，故 $E_Z$ 投影到 $x$ 坐标后仍为 $k$ 维。选 $k$ 个坐标单射，得到 $|G\cap E_Z|\le q^k$。要求 $H_{a,b}$ 包含 $E_Z$ 时，$k$ 条独立方向约束可从其余 $s-k$ 个斜率分量决定 $k$ 个分量，任一点再确定 $b$。故至多有 $q^{s-k}$ 张来源超平面。

在每张相关超平面上用 $G\cap E_Z$ 代替 $Z$，按超平面分别计费，总费用至多 $q^s$。每张超平面最终至少要标出 $q^s/2$ 个格点，否则可挑选一个完全避开标记的半数子集。全部原查询的横截数因此至少 $q^{s+2}/2$。

## 4　降维与适用范围

对固定 $H$，$u(p)$ 落在维数 $s+1$ 的线性空间 $W_H$ 内。$u(p)u(p)^\top$ 落在 $\operatorname{Sym}^2 W_H$ 中，后者维数为 $d_s$。首个对角元为 1 又省去一个仿射维数，因此每个查询的仿射维数至多 $d_s-1$。这一步不能把全样本的仿射维数代入。

应用推论 3 投影到 $\mathbb R^{d_s}$，所需刺点数至少 $q^{s+2}/(2d_s)$。所选子集占全体的比例是 $1/(2(s+1)q^2)$。给定充分大的 $R$，取不超过 $\sqrt{R/(2(s+1))}$ 的最大偶数 $q$，即得 (1)。更高维直接嵌入即可，刺点在嵌入子空间外不能命中任何指定查询。和[平面构造](263_planar_weak_nets_by_separated_bending.md#count)一样，保持所有空交的充分小有理一般位置扰动及缩放可给出整点样本。若要求查询为满维凸体，可统一略微加厚所有查询，保持每个原来空的子族交仍为空。证毕。

**后果。** 同一族给出分数刺穿预算 $R$ 下的积分间隙 $\Omega_s(R^{s/2})$。对整数 $p\ge t$，只要 $p/t$ 充分大，令 $R=p/t$，任意 $p$ 个查询的样本关联总数至少为 $t|G|$，故有一点被至少 $t$ 个查询包含。按 $(p,t)$ 问题的通常适用范围 $t\ge d+1$，可取下界 $\Omega_s((p/t)^{1+s/2})$。若查询不足 $p$ 个，可在加厚时为每个查询取多个互异的极小扩张副本，全部保留同样的样本质量，且仍含一组与原族保持所有空交的代表。

<a id="english"></a>

## Generic projection of flat queries and a dimension bound for weak nets

**Projection lemma.** Let $\mathcal A$ be a finite family of affine spaces of dimension less than $d$ in $\mathbb R^m$, $m\ge d$. A generic linear map $T:\mathbb R^m\to\mathbb R^d$ is injective on each member. For any $z$ and any subfamily whose images contain $z$ with pairwise distinct preimages $x_A\in A$, one has
$$
                  \sum_A(d-\dim A)\le d.
$$

**Proof.** For each subfamily write $A=a_A+\operatorname{im}B_A$ with $B_A$ of full column rank, and consider the affine system $y=T(a_A+B_A t_A)$ for all its members. Require that its coefficient matrix and augmented matrix attain their respective maximal ranks, and that each $TB_A$ have full column rank. These conditions hold simultaneously on an open dense set since there are only finitely many systems.

Fix a given solution with $y=z$. Under any variation $T+\epsilon S$, it continues differentiably near $\epsilon=0$. Indeed, both ranks remain constant and equal. Keep the free variables at their specified values and solve using the same nonsingular minor. For each $u_A$ perpendicular to $\operatorname{im}(TB_A)$ differentiation gives $u_A^\top y'=u_A^\top Sx_A$. Consequently
$$
         \sum_A u_A=0\quad\Longrightarrow\quad
         \sum_A u_A x_A^\top=0
$$
by varying $S$. If the normal spaces fail to form a direct sum, take a nontrivial relation of minimal support and omit zero terms. The relation space of those vectors is one-dimensional, since otherwise one could cancel a term. Each column in the matrix equality gives a relation. Thus each coordinate of $x_A$ is constant across the support, contrary to distinctness. Summing the dimensions of the normal spaces proves the lemma.

In particular, projecting any finite family of sets of affine dimension at most $a<d$ can decrease its piercing number by a factor of at most $\lfloor d/(d-a)\rfloor$. Collect only the preimages from sets actually pierced. If several have the same preimage, keep it once. Compare the generic section theorem of Lovász in [Raz and Wigderson, §5](https://www.math.ias.edu/~avi/PUBLICATIONS/RazWi2019.pdf#page=18).

**Application.** For each fixed $s\ge1$, in every dimension $d\ge\binom{s+2}2$ there are sets requiring $\Omega_s(R^{1+s/2})$ points in a weak $1/R$-net for convex sets. We use the grid and half-subsets from [Bhore, Browne and Zheng, Theorem 4](https://arxiv.org/pdf/2610.40982#page=10). Their stated sufficient dimension is $(s^2+5s)/2$. The saving here is $s-1$ dimensions.

For even $q$, take $G=[q]^s\times[(s+1)q^2]$ and $q^{s+2}$ hyperplanes $y=a\cdot x+b$ with $a\in[q]^s$, $b\in[q^2]$. Lift $p$ to $u(p)u(p)^\top$ with $u(p)=(1,p)^\top$. On each hyperplane take the hulls of the images of all subsets of size $q^s/2$. Every positive convex representation of a piercing matrix $Z$ uses original points spanning the same affine flat $E=\{p:u(p)\in\operatorname{im}Z\}$, by the sum of squares formula for the kernel. Write $k=\dim E$. Projection onto the first $s$ grid coordinates preserves dimension on every graph hyperplane. Thus $E$ has at most $q^k$ grid points and lies in at most $q^{s-k}$ graph hyperplanes, by solving for $k$ slopes and the intercept. Marking $E\cap G$ on each such hyperplane costs at most $q^s$ incidences per piercing matrix. Every hyperplane needs at least $q^s/2$ marks to hit every half-subset, giving a lower bound $q^{s+2}/2$ before projection.

On one hyperplane the homogeneous vectors lie in an $(s+1)$-space. Their symmetric squares span dimension at most $d_s=\binom{s+2}2$, and fixing the top left entry at one bounds the affine dimension by $d_s-1$. Project the entire construction once to dimension $d_s$. The piercing number stays at least $q^{s+2}/(2d_s)$. The sample remains injective by including the singletons in the projection lemma. Take the largest even $q\le\sqrt{R/(2(s+1))}$, so all designated hulls remain heavy. This gives the claimed bound.
