# 275　任意有限支撑上的等差列、方向熵和锚点

2026-12-17 · [有理曲线估计](273_rational_grid_curves_and_cubic_direction_counts.md) · [平面下界](272_two_quadratic_coordinates_for_planar_weak_nets.md) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

后续[四指标下界](294_optimal_grid_growth_and_bits_for_four_indices.md#models)证明 $(\alpha,\beta)=(0,1)$ 的一般速度共同步幅情形也已达紧阶。去掉共同步幅后的改进见 [295](295_speed_levels_without_a_common_step.md#main) 与 [297](297_modular_anchors_for_polynomially_many_steps.md#main)。

<a id="main"></a>

## 1　从盒中整点到任意实点

取任意有限集 $P\subset\mathbb R^m$，$|P|=N$，$4\le q\le N$ 为偶数，$R=2N/q$。记录若干列
$$
             p,p+v,\ldots,p+(q-1)v\in P,\qquad v\ne0 .
$$
步向量包括步长。设 $F=(X,Y)$ 为定义在 $\mathbb R^m$ 上、在 $P$ 上单射的 $C^2$ 映射。沿每条记录所在的实线段，两坐标是无极点、分子分母次数至多 $d\ge1$ 的有理函数。仍只取每列所有半数标签的像凸包作查询。

对每个出现的 $v$，记 $\delta_v$ 为步向量等于 $v$ 的两两标签不交记录最多能覆盖 $P$ 的比例。约定
$$
             L(R)=\frac{\log(2R)}{\log\log(4R)} .
$$

**定理 1。** 固定 $\delta>0$，考虑全体 $\delta_v\ge\delta$ 的记录。对它们有实际横截集，大小为
$$
              O_\delta\big(Rd\,L(R)^{3+\alpha+\beta}\log\log(4R)\big).          \tag{1}
$$
其中两个指数的取值如下。

* 若存在实线性形式 $l$ 使全部所用方向 $l(v)=1$，取 $\alpha=0$。一般取 $\alpha=1$。
* 若在每个 $p\in P$，所用记录经过该点时非零的 $|dX(p)v|$ 之比不超过 $q^C$，取 $\beta=0$，常数还可依赖固定的 $C$。一般取 $\beta=1$。

两个条件都满足时，(1) 为 $O_{\delta,C}(Rd\log^3 R/(\log\log R)^2)$，由[笔记 272](272_two_quadratic_coordinates_for_planar_weak_nets.md)在 $d=2$、$\delta=1/4$ 时达到。结论不限制环境维数、坐标位数或整格密度。另有一个无方向频率要求的界。若 $q\ge R$，则全部查询有 $O(Rd)$ 大小的横截集。

## 2　方向熵与小整数关系

称向量表 $v_1,\ldots,v_t$ 在数字 $0,\ldots,q-1$ 上独立，若所有 $q^t$ 个和 $\sum_i a_i v_i$ 互异。

**引理 2。** 对任意这样的表，有
$$
                  \sum_{i=1}^t\delta_{v_i}\le\frac{\log N}{\log(q/2)}.         \tag{2}
$$

**证明。** 令 $Z$ 均匀取自 $P$，$U_i$ 均匀取自 $\{0,v_i,\ldots,(q-1)v_i\}$，所有变量独立。用 Shannon 熵。独立加噪会减少互信息，故
$$
 \begin{aligned}
 H(Z+\textstyle\sum U_i)-H(Z)
 &=\sum_i I(U_i;Z+U_1+\cdots+U_i)\\
 &\le\sum_i I(U_i;Z+U_i).
 \end{aligned}
$$
这是熵和集不等式的一种用法，相关背景见 [Tao](https://arxiv.org/abs/0906.4387)。对第 $i$ 项，把 $P$ 分为实现 $\delta_{v_i}$ 的不交列和其余单点。右边的观测再给出 $Z$ 的所在块，互信息只会增加。块号独立于 $U_i$。给定单点时增益为 $\log q$，给定整列时，和至多有 $2q-1$ 种值，而原标签均匀取自 $q$ 个位置，故增益至多 $\log 2$。左侧至少 $t\log q-\log N$，由给定 $Z$ 后的条件熵得出。相减即得 (2)。证毕。

在待处理方向中选一组极大独立表，得
$$
 t\le \frac{\log N}{\delta\log(q/2)},\qquad
 v=\frac1a\sum_{i=1}^t c_i v_i,\quad
         1\le a<q,\quad |c_i|<q,\quad a,c_i\in\mathbb Z.            \tag{3}
$$
第二式由向表中加入 $v$ 后两个数字和相同得到，新向量的系数非零。表中已有的向量直接用单位表示。这里无须 $v_i$ 在线性代数意义下独立。

若只知道每个方向的列并集覆盖 $\delta N$ 个点，则引理仍可在改变常数后使用。固定步向量时，按平移子群 $\mathbb Z v$ 的陪集分组，每组等同于整数轴上的等长区间。极大不交组的每条列向两边各扩 $q-1$ 步即覆盖原并集，故 $\delta_v\ge\delta/3$。

<a id="anchors"></a>

## 3　任意有限实点集中的短列锚点

**引理 3。** 对整数 $4\le r\le N$，可在 $P$ 中选
$$
                O\left(\frac{N\log N}{r\log r}\right)
$$
个点，同时命中包含于 $P$ 的每一条非零步长 $r$ 项等差列。若指定各列的 $l(v)=1$，则只需 $N/r$ 个点。

**证明。** 先以加法映射将 $P$ 单射到整数轴。选取有限个坐标向量在有理数域上的张成空间的一组基，把 $P$ 的系数统一清分母，再以充分大的整数为底编码这些有限整向量，避免所有非零点差映为零。列关系保持。取 $r/2\le p\le r$ 的素数。在整数像中按模 $p^j$ 的剩余类自上而下分块，直至单点。每个有全部 $p$ 个非空子块的节点，都选入其最小子块的全部点。若列的公差恰被 $p^j$ 整除而不被 $p^{j+1}$ 整除，则前 $p$ 项访问了一个节点的全部子块。

设节点有 $n$ 个点，每个子块至少 $a$ 个点。子块概率向量可写为以 $pa/n$ 为权重的均匀分布与另一个分布的混合。熵的凹性给出该节点的熵乘 $n$ 至少为 $pa\log p$。全树的熵乘相应节点大小之和由链式法则等于 $N\log N$。所以选入点数至多 $N\log N/(p\log p)$。若有共同步长形式，改选 $\lfloor l(x)\rfloor\bmod r$ 中最小的一类即可。证毕。

整数区间上的公差模素数办法及平方根尺度的更精确常数，参见 [Hitting Arithmetic Progressions at the Square-Root Scale](https://arxiv.org/abs/2606.01780)。这里要控制任意稀疏支撑，允许不同步长有任意大的素数赋值。

## 4　固定方向表后的刺点

令 $K=2^{16}d$，$\ell=q/K$。在每列的实参数区间按[笔记 273 引理 3](273_rational_grid_curves_and_cubic_direction_counts.md#blocks)分段。$\ell<2^{48}$ 时直接用全样本。否则每个半数子集有三个相距至少 $\ell/10$ 的依次所选标签落在同一好段内。在中间标签之后的 $r=\lfloor\ell/2^{40}\rfloor$ 个位置中用引理 3 取到一个锚点。所有列共用同一个锚点集。

固定锚点 $p$，考虑
$$
     A(v)=dX(p)v,\qquad D(v)=\det(dF(p)v,d^2F(p)[v,v]).
$$
按 (3) 写入 $v$，则 $aA(v)$ 和 $a^3D(v)$ 分别是 $c_1,\ldots,c_t$ 的一次和三次齐次式。由[笔记 273 引理 2](273_rational_grid_curves_and_cubic_direction_counts.md)（一元时直接成立），取 $B=1+tq$，非零 $|a^3D|$ 可由 $O(t^3)$ 个比为 $B$ 的区间覆盖。除回 $a^3$ 后比至多 $B^4$。对 $|A|$ 同理得到 $O(t)$ 个比至多 $B^2$ 的区间。在速度条件下只需一个比至多 $B^C$ 的区间。因此 $D/A$ 的带符号二进尺度至多为
$$
                         O_C(t^{3+\beta}\log(2tq)).
$$
在锚点像之外，对每个尺度按[笔记 273 式 (4)](273_rational_grid_curves_and_cubic_direction_counts.md)添加一个竖向偏移点。长短弦论证原样成立，因为只用到锚点到中间标签的步数和好段上的导数。成本为
$$
             O_C\left(Rd\left(\frac{\log N}{\log r}\right)^\alpha
                          t^{3+\beta}\log(2tq)\right).              \tag{4}
$$

只考虑 $q<R$，则 $N<R^2$。若 $q\le d L(R)^3$，用 $N$ 已足够。否则 $\log r=\Omega(\log\log(4R))$（有界的 $R$ 调常数），$t=O_\delta(\log R/\log q)$，$\log(2tq)=O_\delta(\log q)$。代入 (4) 即得 (1)。

<a id="long"></a>

## 5　长列无须方向复用

设 $q\ge R$。每条出现过的实直线 $H$ 至少有 $q$ 个标签，记 $n_H=|P\cap H|$，$I=\sum n_H$。由任意两线至多交于一点和 Cauchy–Schwarz，
$$
             I^2\le N\big(I+(I/q)^2\big),\qquad I\le2N,
$$
因为 $N/q^2=R/(2q)\le1/2$。故只需在每条实直线上花费 $O(d n_H/q)$。

在 $H$ 上任选单位方向 $v_0$ 和实坐标。仍设 $\ell=q/(2^{16}d)$，$\ell<2^{48}$ 时取全部标签像。否则在该坐标上用二进半开区间树。保留至少含 $\ell/2^{46}$ 个标签的区间，保留树中有两个保留子区间的节点至多 $O(n_H/\ell)$ 个。确实，可在充分粗的层开始，只需覆盖各列中下述尺度。叶子两两不交，分叉数至多叶数。对每个这样的分叉节点的两个子区间，设其长度为 $a$，中心为 $p$，放入 $F(p)$，并在 $A_p(v_0)\ne0$ 时放入
$$
              F(p)+\left(0,2^{-23}(2^{44}a)^2D_p(v_0)/A_p(v_0)\right).
$$
这里 $p$ 可以是非标签点。

验证任意一条步长绝对值为 $s$ 的记录。仍取同一好段内相隔至少 $\ell/10$ 步的三个所选标签。取二进长度 $a$ 满足 $\ell s/2^{45}<a\le\ell s/2^{44}$。中间标签所在区间及其左右邻居均在两外标签之间，各包含至少 $\lfloor a/s\rfloor\ge\ell/2^{46}$ 个原列标签。故该区间和它的同胞都被保留，其中心到中间标签的距离小于 $\ell s/2^{40}$。沿实际步向量 $v=\pm s v_0$ 有 $D_p(v)/A_p(v)=s^2 D_p(v_0)/A_p(v_0)$。因此上面的偏移相对 $\ell^2|D_p(v)/A_p(v)|$ 介于 $2^{-25}$ 与 $2^{-23}$，仍落在[笔记 273 式 (5)](273_rational_grid_curves_and_cubic_direction_counts.md)的长短弦之间。退化时只需中心的像。合计 $O(Rd)$，证毕。
