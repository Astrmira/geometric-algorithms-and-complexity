# 482　球内的稀疏数位交换，同时给出许多长直线和分离方向

2026-12-18 · [English proof](#english) · [联合计数上界](481_a_direction_incidence_bound_from_joint_rectangle_counts.md#main) · [斜率与截距的特殊档](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main)

<a id="main"></a>

## 1　主指数的系数

令 $\mathcal I(n)$ 为平面上至多 $n$ 个点与至多 $n$ 条互异直线的最大关联数，要求每点处非零有限斜率的绝对值在每个二进档中至多出现一次。令 $L=\log n$，使用自然对数。

**定理 1。** 对充分大的 $n$，
$$
  \boxed{ nL^{1/8}\exp\sqrt{(\log 2)L}
      \ \ll\ \mathcal I(n)\ \ll\
              nL^{1/4}\exp\sqrt{(\log 2)L}.}                        \tag{1}
$$
下界可只用正整数坐标和平行类斜率 $-B^{2j}$，其中整数 $B\ge2$ 可任意预定，$j$ 取连续正整数。故即便要求全体不同方向按任意固定倍数分开，上界的主指数也不能减小。上界来自 481，下证下界。

<a id="ball"></a>

## 2　把位号放在球内

取大整数 $k$，令 $H=2^k,\ T=kH$，写 $V_k(R)$ 为半径 $R$ 的 $k$ 维欧氏球体积。令
$$
                    M_k=\frac{2^k V_k(T)}{k!}.
$$
对任意整数 $a$ 记 $w_a=B^{a+T}$。一个标号由两个整数集合 $X,Y$ 给出，允许交叠，要求
$$
            |X|+|Y|=k,\qquad \sum_{a\in X}a^2+\sum_{a\in Y}a^2\le T^2 .
$$
把它放在 $(1+\sum_{a\in X}w_a,\,1+\sum_{a\in Y}w_a)$。数位只取零一，坐标唯一。把每个位号连同所属集合看成一项，共有 $k!$ 种排序。以单位小立方体夹球，点数至多
$$
             \frac{2^k V_k(T+\sqrt k/2)}{k!}\le 2M_k               \tag{2}
$$
对充分大的 $k$ 成立。

取 $1\le j\le H$。对每个有 $k$ 个互异整数的集合 $U$，满足
$$
                         \sum_{u\in U}u^2\le T^2-k H^2,            \tag{3}
$$
取直线
$$
          (y-1)+B^{2j}(x-1)=\sum_{u\in U}w_{u+j}.                  \tag{4}
$$
右端各项均为整数，因为 $u+j\ge -T$。不同 $U$ 给出不同截距。每个 $u$ 独立二选一，把 $u-j$ 放入 $X$ 或把 $u+j$ 放入 $Y$。未通过平方和检验的选择都丢弃。把一组选择与逐项翻转后的选择配对，两个平方和的平均为
$$
                    \sum_{u\in U}u^2+kj^2\le T^2 .
$$
故至少 $2^{k-1}$ 个选择合法，自动保证所用位号在 $[-T,T]$。它们给出互异的点且都在 (4) 上。

<a id="volume"></a>

## 3　计数与消去参数

满足 (3) 的集合数为 $\Theta(V_k(T)/k!)$。上界同 (2)。下界先计有序整数列，记 $R_0=T\sqrt{1-1/k}$。个数至少为 $V_k(R_0-\sqrt k/2)\gg V_k(T)$。每一对坐标相等时，删去一个坐标即得单射，故有重复的列数至多
$$
       \binom{k}{2} V_{k-1}(T+\sqrt k/2)
                     =O(k^{5/2}/T)V_k(T)=o(V_k(T)).
$$
这里用 $V_d(1)=\pi^{d/2}/\Gamma(1+d/2)$ 及 Stirling 公式。除以 $k!$ 即得结论。因此所用直线数为 $\Theta(H V_k(T)/k!)=\Theta(M_k)$，关联数为 $\Omega(M_k 2^k)$。每点每方向至多一条，故点数也是 $\Theta(M_k)$。

取绝对常数 $C_0$ 使两类对象数都至多 $C_0 M_k$。由 Stirling 公式，
$$
        \log M_k=k^2\log 2-\tfrac12 k\log k+O(k).                  \tag{5}
$$
给定 $n$，取满足 $C_0 M_k\le n$ 的最大 $k$。用 $k$ 和 $k+1$ 夹逼，得 $L=k^2\log 2-\tfrac12 k\log k+O(k)$，即
$$
          k\log 2=\sqrt{(\log 2)L}+\tfrac18\log L+O(1).
$$
取 $\lfloor n/(C_0 M_k)\rfloor$ 份水平平移副本。每次选择一个足够大的正整数平移量，使点集分离并避免同斜率直线重合，只有有限多个禁值。各副本内关联数相加即得 (1)。$\square$

若把位号都限制在长度 $O(H)$ 的同一个区间中，按一个固定平移交换位号时，边界可能同时损失许多选择。这里用的是所有位号平方和的统一预算，每个平移都保留至少一半的选择。式 (5) 中的负项来自球体积和无序集合的计数。

<a id="limits"></a>

## 4　直接推翻两个可能的多对数加强

**推论 2。** 在 [365 定理 2](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) 中，即便只要求高度为零的情形，逐函数特殊档数和每个标号的剩余打包数也不能同时限制为固定次多对数。

将每个点 $(a,b)$ 视为基线 $g(x)=ax+b$，将 (4) 视为标号 $(x_u,y_u)$，其中 $x_u=B^{2j}$，$y_u$ 为该直线的纵截距。所有关联高度为零，同一标号上各斜率互异，故都满足 365 的严格分离条件。固定基线和档号至多删一次。设特殊档数至多 $P$，剩余打包数至多 $Q$，则总关联至多 $n(P+Q)$。由 (1) 的构造，$P+Q$ 至少为 $\Omega(L^{1/8}\exp\sqrt{(\log 2)L})$。可将每个 $y_u$ 同时加一个充分小的正数，仍有严格分离且所有关联高度为正。

**推论 3。** 在 [473 定理 1](473_constant_relative_transversality_by_local_line_parameters.md#main) 中，若去掉一切横距条件及表外项，就不能把 $B+1$ 换成任何固定次多对数，哪怕割线没有误差。

仍在原点线平面工作，取 $B$ 使 $B^2>8192$。在每点按斜率绝对值递增排序。对排在前 $t$ 名之后的任一行，取 $d$ 为本行斜率的绝对值，所有先前行均在半径 $d$ 内。任两先前行的斜率差小于等于 $d/B^2$，离目标却至少为 $(1-B^{-2})d$，故 473 的换向结论在 $h=1$ 时已失败。取 $t=\lfloor 2^{k/2}\rfloor$，累计有 $I-O(nt)=(1-o(1))I$ 次失败。这与上述任何多对数替换均矛盾。

两个推论都针对中间的关联计数。全行共线时，行内许多子集的凸包可以由同一个中间点击中。式 (1) 本身不给出平面一般凸集弱网的同阶下界。

<a id="english"></a>

## English proof

Let $\mathcal I(n)$ denote the largest number of incidences of at most $n$ points and at most $n$ distinct lines in the real plane when at any point each dyadic bin of absolute nonzero finite slopes contains at most one incident slope. With $L=\log n$ in natural units,
$$
 n L^{1/8}\exp\sqrt{(\log 2)L}
 \ll\mathcal I(n)\ll n L^{1/4}\exp\sqrt{(\log 2)L}.
$$
The upper bound is [481](481_a_direction_incidence_bound_from_joint_rectangle_counts.md#english). The construction below uses positive integral point coordinates and slopes $-B^{2j}$ for any prescribed integer $B\ge2$.

For a large integer $k$ put $H=2^k,\ T=kH$ and $M_k=2^k V_k(T)/k!$, where $V_k(T)$ denotes the volume of the Euclidean $k$-ball of radius $T$. Write $w_a=B^{a+T}$. Take the points
$$
 (1+\sum_{a\in X}w_a,\ 1+\sum_{a\in Y}w_a)
$$
for integer sets $X,Y$ with $|X|+|Y|=k$ and $\sum_X a^2+\sum_Y a^2\le T^2$. They may overlap. The digits uniquely identify both sets. Ordering the $k$ colored positions and covering lattice points by unit cubes bounds their count by $2^k V_k(T+\sqrt k/2)/k!\le2M_k$.

For each $1\le j\le H$ and each $k$-element integer set $U$ of squared sum at most $T^2-kH^2$ take
$$
 (y-1)+B^{2j}(x-1)=\sum_{u\in U}w_{u+j}.
$$
The intercepts distinguish the sets. Independently for each $u$, put $u-j$ into $X$ or $u+j$ into $Y$. Complementary choices average $\sum_U u^2+kj^2\le T^2$ in squared sum. Hence at least $2^{k-1}$ choices give distinct admissible points on the line. This global constraint avoids paying a separate boundary loss for every shifted digit.

There are $\Theta(V_k(T)/k!)$ choices of $U$. Indeed the ordered count before excluding repeats is at least $V_k(T\sqrt{1-1/k}-\sqrt k/2)\gg V_k(T)$ by rounding, and at most $V_k(T+\sqrt k/2)$. Deleting one repeated coordinate for each possible colliding pair bounds the excluded count by
$$
 \binom{k}{2} V_{k-1}(T+\sqrt k/2)=O(k^{5/2}/T)V_k(T)=o(V_k(T)).
$$
This uses $V_d(1)=\pi^{d/2}/\Gamma(1+d/2)$ and Stirling's formula. Divide by $k!$. There are therefore $\Theta(M_k)$ lines, $\Omega(M_k2^k)$ incidences and $\Theta(M_k)$ points since each point has degree at most $H$.

For an absolute constant $C_0$ bounding both object counts by $C_0M_k$, take the largest $k$ with $C_0M_k\le n$. Stirling's formula and comparison with $k+1$ give
$$
 L=k^2\log 2-\tfrac12 k\log k+O(k),\qquad
 k\log 2=\sqrt{(\log 2)L}+\tfrac18\log L+O(1).
$$
Use $\lfloor n/(C_0M_k)\rfloor$ horizontal translates by sufficiently separated positive integers, avoiding the finitely many offsets identifying lines. The internal incidences add and give the lower bound.

**Two consequences.** In [365, Theorem 2](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#english), take the points $(a,b)$ as functions $ax+b$, and each line as a label whose abscissa is $B^{2j}$ and whose ordinate is the intercept. At each label the incident functions have distinct slopes and zero height, hence satisfy the separation condition. An exceptional bin deletes at most one incidence per function. If the bin budget is $P$ and the residual packing bound is $Q$, the incidence count is at most $n(P+Q)$. Thus $P+Q=\Omega(L^{1/8}\exp\sqrt{(\log 2)L})$. A sufficiently small common upward shift of the label ordinates makes all incident heights positive while keeping strict separation.

In [473](473_constant_relative_transversality_by_local_line_parameters.md#english), use the original lines, zero errors and $B^2>8192$, ordering by increasing absolute slope at each point. For a target of absolute slope $d$, all earlier slopes are at distance at most $d$ from it but differ from one another by at most $d/B^2$, whereas each is at distance at least $(1-B^{-2})d$ from the target. Thus for $h=1,\ t=\lfloor 2^{k/2}\rfloor$ all but $O(nt)=o(I)$ incidences fail. Without the horizontal restrictions and off-list term no fixed polylogarithm can replace the width count in that estimate.

These obstructions concern incidence estimates. Collinear subsets on a given row can share piercing points, so the construction alone does not give a comparable weak-net lower bound. $\square$
