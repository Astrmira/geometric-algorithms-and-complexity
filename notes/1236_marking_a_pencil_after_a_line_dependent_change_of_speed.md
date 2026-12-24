# 1236　每列可选提升速度时，同一个实刺点仍只标记 $O(q)$ 项

2026-12-24 UTC · 手册第 2 问 · [自由位与实线不交](1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md#main) · [四进制表](1235_a_single_position_clock_with_summable_windows_and_no_short_initial_table.md#main) · [斜率校正](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main) · [两种高度码](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#charge) · [English proof](#english)

<a id="main"></a>

## 1　给定方向和实际速度的区别

用 1235 的 $S,W,B$ 及 $X\le p\le12X$，$q=2^p$。另给整数 $h\ge2$，使
$$
                         q/2<h^4 S\le q .
$$
每条记录配上四个粗指标 $\ell,i,j,k\in\{0,\ldots,h-1\}$。这 $h^4 S$ 项称为给定方向。1234 为同一给定方向在不同原线上加入的整数坐标速度可以不同。这里明确核验标记时只按给定方向计费。

**定理。** 可取 $C h$ 个普通坐标、$S$ 个时钟及一个整数坐标，$C$ 为绝对整数。令 $N$ 为其直积点数。若 $\log N=O(q)$，则存在 $N$ 个平面点，无三点共线，坐标为 $O(q)$ 位整数，及一批各有 $q$ 个点的列。取每列每个半数子集的凸包作测试，横截数为 $\Omega(N)$，分数横截数至多 $2N/q$。刺点可以是任意实点。常数允许依赖 $\log N=O(q)$ 中的常数。

## 2　在新增坐标上先取零系数

以下线性形式与 687 对应，细幂用四进制。令 $H=2^{C_1 B}$，$C_1$ 为充分大的绝对整数。把 $S$ 条记录按 $F$ 递增从零编号，用 $w=\lceil S^{1/16}\rceil$ 进制从高到低写十六位 $d_r$，置
$$
 \theta=\sum_{r=0}^{15}4^{-2rw-d_r},\qquad
 L_*=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\qquad e=i+hj+h^2k.
$$
记八个量及对应线性形式为
$$
 \begin{gathered}
 A_v=L_*4^a+H^{-1}4^{2t-a}\theta,\qquad T_v=4^t,\\
 B_v=4^bH^{-16h(i+1)},\quad C_v=4^cH^{-16h^2(j+1)},\quad
                Z_v=4^zH^{-16h^3(k+1)},\\
            A'_v=A_v^2/T_v,\quad B'_v=B_v^2/T_v,\quad C'_v=C_v^2/T_v .
 \end{gathered}                                                       \tag{1}
$$
这里 $B_v$ 是线性形式的值，位置界仍记为 $B$。所有形式在新增整数坐标上的系数暂取零。

具体实现只需每个方向动 $90$ 个普通坐标和本记录的时钟。$L_*$ 的四项各开一组，按 $H$ 的指数选一个坐标，速度 $4^a$。其平方的十六个有序项按指数和选取，速度 $4^{2a-t}$。还有
$$
          A'_v=L_*^2 4^{2a-t}+2H^{-1}L_*4^t\theta
                            +H^{-2}4^{3t-2a}\theta^2.
$$
中项用 $4\cdot16$ 组，速度 $4^{t-2rw-d_r}$。$A_v$ 的校正项与 $A'_v$ 的尾项只依赖记录，放在本记录的时钟系数上。$B_v,B'_v,C_v,C'_v,Z_v,T_v$ 另用六组，速度指数分别为 $b,2b-t,c,2c-t,z,t$。每组只需 $O(h)$ 个坐标，补零到固定的 $Ch$ 个。时钟的单位分量和四个活动位置区别所有给定方向。速度均在 1235 式 (2) 中，所以可用 1234 的列，时刻可依所在原线而变。

记 (1) 中取值为 $B_v,C_v$ 的两张公用线性形式为 $\mathsf B,\mathsf C$。取初始投影及齐次二次项
$$
  S_0=A+\mathsf B+\mathsf C,\qquad W_0=A'-B'-C',\qquad
  Q_1=-TZ,\qquad Q_2=-(A-\mathsf B-\mathsf C)Z ,
$$
对实际提升速度 $v'$，有
$$
          S_0(v')Q_2(v')-W_0(v')Q_1(v')=2B_v C_v Z_v .
$$
取一般的小线性扰动 $(S_1,W_1)$，再令 $\Phi=(S_1,W_1)+\rho(Q_1,Q_2)$，$\rho>0$ 充分小。

<a id="bounds"></a>

## 3　所有实际速度共用同一组不等式

对源点凸包内的任意 $P$ 及任一提升速度 $v'$，记
$$
 s=D\Phi_1(P)v',\quad m=D\Phi_2(P)v'/s,\quad E=Q_2(v')-mQ_1(v'),
 \qquad J=a-t,\quad \mu=L_*4^J .
$$
置 $\omega=16h(1+h+h^2+e)+4h+\ell$。则可同时保持
$$
 \begin{gathered}
 s>0,\qquad \tfrac12 H^{-\omega}4^F<E<4H^{-\omega}4^F,\qquad
 \left|m-\mu-H^{-1}4^{-J}\theta\right|<H^{-2}.                      \tag{2}
 \end{gathered}
$$
在初始投影中，横速为 $A_v+B_v+C_v=(1+o(1))H^{4h+\ell}4^a$，行列式给出中式。斜率距 $A_v/T_v$ 至多 $(B_v+C_v)/T_v$。所有细指数为 $O(B)$，故取 $C_1$ 足够大有严格余量，有限个速度及紧凸包允许一同扰动。新增速度至多 $4^B$，对初始计算没有影响。

线性阶段同时要求样本横坐标互异、不同方向的实际速度投影不平行、不同平行线的像线不同，及任三条两两不平行而不共点的实线的像线不共点。最后一项的避零理由见 [公共原像](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof)。若在投影开集上三像线总共点，固定其中一次投影，记三原像为 $P_i$、像线法向为 $n_i$。沿任意线性增量 $D$ 对交点求导，得 $n_i^\top y'=n_i^\top DP_i$。用三个法向的唯一线性关系消去 $y'$，三个系数均非零，逐列变 $D$ 得 $P_1=P_2=P_3$，矛盾。各项因而只排除有限个非零多项式的零集。

弯曲取小，保留线性像中原来为空的全部二重、三重整列凸包交。若一个实刺点至多落在两列整凸包内，全部标记即可。否则这些列的线性像两两不平行，任意三条都来自并发原线。固定两条后得全部原线通过同一点 $P$，且 $P$ 落在所有原列线段内，因为线性投影在各线上单射。由 **1234 的实线不交性**，各列给定方向互异。因此即使有许多不同的提升速度，此处列数仍至多 $h^4 S\le q$。仅有标号不重合不能推出这个结论。

<a id="mark"></a>

## 4　标记与两次粗筛

写刺点为 $\Phi(P)+\rho(U,V)$，在每条出现的列上写 $P=P_0+\tau v'$。若刺点是某些列像点的凸组合，对 $\Phi(P+(t'-\tau)v')$ 精确展开，以第二坐标减 $m$ 倍第一坐标，得到
$$
                  R_v=\frac{V-mU}{E}
                       =\sum_{t'}\lambda_{t'}(t'-\tau)^2\in[0,1].
$$
因此标记 $|t'-\tau|\le\sqrt{R_v}$ 的项即可碰到每个这样的表示。两条出现的参考列 $1,2$ 若有不同斜率，用仿射外推得
$$
 R_v\le 2\frac{\max(|m-m_1|,|m-m_2|)}{|m_1-m_2|}
                             \frac{\max(E_1,E_2)}E .                \tag{3}
$$

先保留已出现的最大两个 $e$ 值，各取一条参考，不足两个则全留。对每个被舍弃的值，参考高度与本高度的比至多 $H^{-15h}$，斜率均在 $(0,H^{5h})$ 内，参考斜率差大于 $H^{-1}$。后者因 $\ell,J$ 不同时主项分开，二者都相同时 $L_*$ 的三个低幂区别 $e$，至少差一，乘 $4^J$ 后仍支配误差。再在每个保留 $e$ 中同样保留最大两个 $\ell$。这次参考高度比至多 $H^{-1/2}$，且较大参考斜率至少为较小者的四倍，也超过被舍弃的斜率，外推比至多二。两次被舍弃者均由 (3) 得
$$
                          R_v<4^{-2B}/4 .
$$
故每条至多标一项。总共至多 $q$ 项。余下至多四组，组内粗指标皆固定。

## 5　保留组

若一批列各有不同的非负整数编号 $r=O(B)$，且 $R_v\le C_2 4^{-r}$，则这批至多标记 $O(q)$ 项。对各编号使用 $u=\max(0,\lfloor r-\log_2\sqrt{C_2}\rfloor)$ 的区间界。只有常数次重复，1235 式 (3) 对不同列选取不同的时刻仍然成立。$u=0$ 且所需半径超过一时用全列。

若 $U=V=0$，每列只标一项。否则按 $\mu=L_*4^J$ 分三类，空类略去。

* 在 $|V|\ge4\mu|U|$ 的类中取最小 $F_0$，由 $\mu/2<m<2\mu$ 和 (2) 有 $R_v\le32\cdot 4^{F_0-F}$。用编号 $F-F_0$。
* 在 $\mu|U|\ge4|V|$ 的类中取最小 $I_0$，有 $R_v\le96\cdot 4^{I_0-I}$，用编号 $I-I_0$。这两类分别使用两个码的单射。
* 其余列的 $\mu$ 只跨十六倍，故 $J$ 只有常数种。固定 $J$，按十六位编号从高位起分组。每一共同前缀下，保留下一位最小的两个已出现子组，在各子组取一参考。若有更多子组，其列相对于两个参考的斜率外推比至多八。因为首个不同位的贡献至少相差四倍，后缀总和相对于该位至多 $4^{-w}$，且 $H^{-2}$ 误差小于最末位校正的固定小比例。由 (3) 可用编号 $F-F_2$，其中 $F_2$ 是第二参考的码。两个保留子组继续，若不足两个子组则直接继续。深度十六、每次至多两支，叶上每个编号唯一。

这证明每个实刺点总共只标记 $O(q)$ 项。每个给定方向至少有 $3N/(8q)$ 列，全部合计 $\Omega(N)$ 列。一个横截集在每列的标记并都超过 $q/2$，否则未标记项能组成一个未命中的半数凸包。因此横截数为 $\Omega(N)$。每标号赋 $2/q$ 给出分数上界。

<a id="precision"></a>

## 6　位数与一般位置

源点和速度都用 $O(B)$ 位的二进有理数，初始形式的 $H$ 幂次为 $O(h^4)$，因而公共二进分母及绝对值均为 $2^{O(h^4B)}=2^{O(q)}$。初始斜率与高度比较留有原尺度的固定比例余量，最小尺度至少 $2^{-O(q)}$。维数的对数也为 $O(q)$。所以在半径 $2^{-C_3 q}$ 的系数盒内可保持上述严格不等式，$C_3$ 充分大。线性避零所需的常次数多项式数目至多 $(Nq)^{O(1)}=2^{O(q)}$，逐变量的有限网格避零给出 $O(q)$ 位选择。由 [空交的统一余量](284_coordinate_cost_of_the_planar_lower_bound.md#separation)，再取 $O(q)$ 位的充分小二进 $\rho$ 保住全部原空交，同时保持横坐标互异和 (2)。

最后在平面上另作 $(x,y)\mapsto(x,y+\delta x^2)$，只作用在有限个像点上。每个三点共线式的 $\delta$ 系数是非零 Vandermonde 行列式，取 $O(q)$ 位充分小的二进 $\delta$ 避开全部禁值，并再次用 284 保住原空交。若新横截集能更小，则把每个刺点换成它所命中各测试在旧坐标中的一个公共点，即为矛盾。此步无须在变换后的曲线上重做二次展开。统一放大得所求整点。$\square$

<a id="english"></a>

## English proof

Let $q/2<h^4 S\le q=2^p$, where the $S$ records are those of Note 1235. Use one prescribed direction per record and four coarse indices, and the line-dependent lift of Note 1234. We prove the bounds $\tau=\Omega(N)$ and $\tau^*\le2N/q$ for all half-row hulls on $N$ points. If $\log N=O(q)$ the sample can be in general position on the integer grid with $O(q)$ bits.

Use (1) as the values of eight common linear forms on the prescribed directions. Each record owns one unit-speed clock. Four coordinate groups indexed by the powers in $L_*$ implement its four terms at speed $4^a$. Sixteen more, indexed by sums of powers, implement the ordered square terms at speed $4^{2a-t}$. The cross term in $A'_v$ takes $4\cdot16$ groups at speeds $4^{t-2rw-d_r}$. The two remaining corrections use the clock. Six additional groups implement the other forms. This gives $90$ moving ordinary entries among $O(h)$ coordinates. All speeds satisfy Note 1235, (2). Different records or coarse indices give nonparallel directions. Initially ignore the new integer coordinate. With $\mathsf B,\mathsf C$ denoting the forms evaluating to $B_v,C_v$, use $S_0=A+\mathsf B+\mathsf C$, $W_0=A'-B'-C'$, $Q_1=-TZ$, $Q_2=-(A-\mathsf B-\mathsf C)Z$. Then $S_0 Q_2-W_0 Q_1$ at every lifted velocity is $2B_v C_v Z_v$.

Perturb the linear projection generically, then bend by $\rho(Q_1,Q_2)$ for small positive $\rho$. Inequalities (2) hold uniformly on the source hull for the derivative slope and normal quadratic coefficient. Indeed the initial horizontal derivative is asymptotic to $H^{4h+\ell}4^a$, and the initial slope differs from $A_v/T_v$ by at most $(B_v+C_v)/T_v$. All fine exponents are $O(B)$, so $C_1$ can be fixed with strict margins.

At the linear stage keep abscissae distinct, preserve nonparallelism of nonparallel lines, distinguish parallel lines and introduce no concurrence of three pairwise nonparallel lines. For the last assertion, persistent concurrence on an open set of projections would give $n_i^\top y'=n_i^\top DP_i$ for arbitrary variations $D$ at the preimages $P_i$ of the common point, with $n_i$ the projected line normals. Their unique dependence has all coefficients nonzero and forces all $P_i$ to coincide, as in Note 681. Preserve every empty intersection of two or three projected row segments when bending. Any point stabbing at least three full hulls then comes from lines through a common source point $P$ in all their segments. **Real disjointness in Note 1234 ensures at most one such line per prescribed direction**, regardless of the number of possible lifted velocities.

Write the stabber as $\Phi(P)+\rho(U,V)$. On the line with source parameter $\tau$ at $P$, exact quadratic expansion gives $R_v=(V-mU)/E$ as the convex average of squared time distances to $\tau$. Marking all row times within $\sqrt{R_v}$ therefore meets every representation. The two-reference estimate (3) is affine interpolation in slope.

Keep the largest two occurring $e$ values, then the largest two $\ell$ values for each retained $e$. In the first pruning the reference height ratio is at most $H^{-15h}$, all slopes are below $H^{5h}$ and the reference slope separation exceeds $H^{-1}$. In the second the height ratio is at most $H^{-1/2}$ and the extrapolation ratio at most two. Thus every discarded row has $R_v<4^{-2B}/4$ and contributes at most one mark. There are at most $q$ rows here.

In each surviving group, distinct nonnegative indices $r=O(B)$ with $R_v\le C_2 4^{-r}$ imply $O(q)$ marks by the summable window bound in Note 1235, uniform over the actual time subsets. The case $U=V=0$ is immediate. Under $|V|\ge4\mu|U|$ use $r=F-\min F$, under $\mu|U|\ge4|V|$ use $r=I-\min I$, each minimum taken in its class. The respective constants $32,96$ follow from (2). Otherwise only constantly many $J$ occur. Fix one. Among records with a common prefix in the sixteen-digit rank, retain the two smallest next digits present. The first differing digit dominates later corrections and the slope error, so the extrapolation ratio for all larger digits is at most eight. Apply (3) with $r=F-F_2$ for the second reference code, then recurse on the two retained branches. There are constantly many nodes. Altogether each point costs $O(q)$ marks, also when it stabs at most two full hulls. There are $\Omega(N)$ rows by coverage. A transversal must mark more than half of every row in total, proving the lower bound. Weight $2/q$ per point proves the fractional bound.

The input and velocities have $O(B)$ bits. Since $h^4B=O(q)$, all initial dyadic scales have $O(q)$ bits and the inequalities retain slack at least $2^{-O(q)}$. A sufficiently fine dyadic coefficient grid of $O(q)$ bits avoids $(Nq)^{O(1)}$ bounded-degree exceptional equations. Use [the uniform empty-intersection bound](284_coordinate_cost_of_the_planar_lower_bound.md#separation) to choose $\rho$ with $O(q)$ bits. Finally replace each output point by $(x,y+\delta x^2)$ for a sufficiently small $O(q)$-bit dyadic $\delta$. The coefficient of $\delta$ in each collinearity determinant is nonzero. Keep all old empty intersections once more, so each new stabber can be replaced by a simultaneous old one. Common scaling gives the integer sample.
