# 单位成本集合覆盖的最坏平方和精确次数

研究笔记 59，2026-12-12。延续[笔记 46](46_fixed_dimension_sos_rank.md)，这里把候选数 $n$ 和最优整数值 $k$ 都指定。下界使用一般集合覆盖。固定维欧氏单源覆盖另有几何限制，其平方根阶下界见笔记 46 的七簇平面构造。

## 1. 结论与模型

设 $1\le k\le n$。在 $n$ 个候选上的非空有限需求族 $\mathcal E$ 中，每个需求 $e$ 是非空子集。令
$$
             S=\sum_{i=1}^n x_i,\quad
             x_i^2=x_i,\quad 0\le x_i\le1,\quad
             g_e=\sum_{i\in e}x_i-1\ge0 .
$$
最小化 $S$，整数最优值为 $k$。记第 $t$ 层为总次数 $2t$ 的平方和松弛，允许对每条线性不等式分别乘以任意次数至多 $t-1$ 的多项式的平方。布尔等式及其倍式按总次数截断。可选地再加入每条布尔从句等式 $\prod_{i\in e}(1-x_i)=0$ 及其不超过总次数的倍式。本节的两个版本都不另加 $S\le K$。

令 $R(n,k)$ 为所有上述整数最优值恰为 $k$ 的需求族里，首次取得精确最优值所需层数的最大值，层数从一算起。

**定理 1.** 对这两种版本，最坏实例都可以取为全部 $(n-k+1)$ 元子集组成的对称需求族 $\mathcal S(n,k)$。有 $R(n,1)=1$，而对所有 $2\le k\le n$，
$$
            R(n,k)=\Theta\big(\min\{\sqrt{nk},\, n-k+1\}\big).       \tag{1}
$$
常数绝对。用总次数表示只差因子二。特别地，在 $2\le k\le n/2$ 上，[笔记 46 §4–5](46_fixed_dimension_sos_rank.md)给出的 $O(\sqrt{nk})$ 一致上界在数量级上精确。

当 $k=2$ 时，对称族就是要求每个 $n-1$ 元子集被命中的例子。相关结果见 [Kurpisz，ICALP 2019](https://doi.org/10.4230/LIPIcs.ICALP.2019.79) 和 [Kurpisz–Potechin–Wirth，式 (3) 及定理 3](https://arxiv.org/pdf/2107.04100#page=3)。本文关心 $k$ 可随 $n$ 改变时的统一结论。第 3 节用均匀小集合及其随机扩张来处理这种变化。

## 2. 最坏实例与两个上界

**对称族最难。** 任给一个大小 $k-1$ 的集合 $B$，都有原需求 $e$ 与 $B$ 不交。故
$$
       g_{[n]\setminus B}=g_e+\sum_{i\notin B\cup e} x_i .
$$
每一层对左式要求的局部化不等式都由右式的逐条条件推出。若采用从句等式，左侧对应的从句多项式也是 $e$ 的从句多项式乘上额外的零一文字，次数预算仍满足。因此原松弛的可行矩也适用于 $\mathcal S(n,k)$。后者整数最优值恰为 $k$，每层下界都不大于原问题，故取得最坏精确层数。$k=1$ 时单条需求就使一阶矩的总和至少为一。

**靠近全选时的直接上界。** 记 $r=n-k$，$y_i=1-x_i$，$Y_A=\prod_{i\in A} y_i$。对每个 $r+1$ 元集 $T$，用某条 $e\subseteq T$ 的需求，乘以 $Y_T^2$。布尔化后 $Y_T^2g_e=-Y_T$。所以在第 $r+2$ 层，伪期望 $\widetilde{\mathbb E}$ 满足
$$
             0\le\widetilde{\mathbb E}Y_T^2
                =\widetilde{\mathbb E}Y_T\le0.
$$
对任意 $r+1\le |A|\le2r$，取 $T\subseteq A$ 如上。由平方矩的柯西不等式，$\widetilde{\mathbb E}Y_A=0$。

对 $|I|\le r$ 定义
$$
          D_I=\sum_{I\subseteq A,\ |A|\le r}(-1)^{|A|-|I|}Y_A .
$$
在 $y$ 的支撑大小至多 $r$ 时，$D_I$ 是支撑等于 $I$ 的指示函数。因此 $D_I^2-D_I$ 多线性化后次数至多 $2r$，且在所有支撑大小至多 $r$ 的点上为零。按支撑大小递增代入可知，次数至多 $r$ 的系数全为零。其余单项式的伪期望都为零，故 $\widetilde{\mathbb E}D_I=\widetilde{\mathbb E}D_I^2\ge0$。当 $r\ge1$ 时由容斥直接有
$$
      \sum_{|I|\le r}D_I=1,\qquad
      \sum_{|I|\le r}|I|D_I=\sum_i y_i .
$$
于是 $\widetilde{\mathbb E}S\ge n-r=k$。当 $r=0$ 时每个单点都是需求，第一层已经精确。这给出 $O(n-k+1)$ 上界。与[笔记 46 的一般证书](46_fixed_dimension_sos_rank.md)合用，得到 (1) 的上界。

## 3. 从一个低层到多个高层的插值

**引理 2.** 给定整数 $0\le\ell<k$，选 $t$ 个互异整数 $k<s_j\le n$。令
$$
 \lambda_j=\prod_{i\ne j}\frac{s_i-\ell}{s_i-s_j},
 \quad
 r_j\ge\sqrt{\frac{\binom{k-1}\ell}{\binom{s_j}\ell}},
 \quad L=\sum_j|\lambda_j|r_j .
$$
若 $L^2<k-\ell$ 且 $2t<n-k+1$，则 $\mathcal S(n,k)$ 的第 $t$ 层仍严格小于 $k$。

**证明。** 把大小为 $s$ 的均匀随机子集上的期望记为 $\mathbb E_s$。使用真正的布尔分布，未归一化地给大小 $\ell$ 的层质量一，给大小 $s_j$ 的层质量
$$
                       b_j=\frac{L|\lambda_j| r_j}{s_j-k}.
$$
层内均匀。只有大小 $\ell$ 的层可能违反需求。归一化前，$S-k$ 的加权期望恰为
$$
                  \ell-k+\sum_j b_j(s_j-k)=\ell-k+L^2<0 .          \tag{2}
$$

固定 $|B|=k-1$ 和 $e=[n]\setminus B$。只需检查对任意 $\deg f\le t-1$ 的局部化条件。对每个 $|I|=\ell$，令 $F_I(s)$ 为在包含 $I$ 的均匀 $s$ 元集上 $f$ 的期望。它是 $s$ 的次数至多 $t-1$ 的多项式，且 $F_I(\ell)=f(I)$。事实上，一个单项式若用了 $I$ 之外的 $h$ 个变量，条件期望恰为 $(s-\ell)_{\underline h}/(n-\ell)_{\underline h}$。因此
$$
                        f(I)=\sum_j\lambda_j F_I(s_j).
$$
在所有 $I\subseteq B$、$|I|=\ell$ 的实向量上，取平方范数 $\|v\|^2=\big(\binom n\ell\big)^{-1}\sum_I v_I^2$。注意分母包含全部 $\ell$ 元集。对每个 $s=s_j$，由条件 Jensen 不等式和双计数，
$$
 \begin{aligned}
 \|F(s)\|^2
  &\le \frac{1}{\binom n\ell\binom{n-\ell}{s-\ell}}
               \sum_{|J|=s}\binom{|J\cap B|}{\ell} f(J)^2\\
  &\le \frac{\binom{k-1}\ell}{\binom s\ell}\mathbb E_s f^2 .
 \end{aligned}                                                      \tag{3}
$$
于是由三角不等式及加权柯西不等式，
$$
   \frac{1}{\binom n\ell}\sum_{\substack{I\subseteq B\\|I|=\ell}} f(I)^2
          \le\left(\sum_j |\lambda_j|r_j\sqrt{\mathbb E_{s_j} f^2}\right)^2
          \le L\sum_j|\lambda_j|r_j\,\mathbb E_{s_j} f^2 .          \tag{4}
$$
左边恰好控制低层的全部负贡献，因为 $g_e(I)=-1$ 仅在 $I\subseteq B$ 时发生。高层始终有 $g_e(J)\ge s_j-k$，故 (4) 右边不超过高层的正贡献。归一化即得到全部局部化不等式。平方非负、布尔和变量界由真实分布保证，从句次数 $n-k+1>2t$。结合 (2) 证毕。

## 4. 达到平方根乘积阶

先设 $k\ge64$，$n\ge512k$。取
$$
 \ell=\lfloor k/2\rfloor,\qquad m=\lceil k/32\rceil,\qquad
 A=2^{16}/k,\qquad b=\left\lfloor\sqrt{(n-\ell)/A}\right\rfloor ,
$$
并在 $m\le j\le b$ 上取
$$
                 s_j=\ell+\lfloor A j^2\rfloor,\qquad
                 r_j=\left(\frac{m}{8j}\right)^\ell .
$$
有 $A m\ge2048$，$s_m\ge64k$，各节点严格递增且至多为 $n$。又 $s_j\ge A j^2$，所以
$$
       \frac{\binom{k-1}\ell}{\binom{s_j}\ell}
           \le (k/s_j)^\ell\le\left(\frac{k}{256j}\right)^{2\ell}
           \le r_j^2 .
$$
层数 $t=b-m+1$ 满足
$$
                 \sqrt{nk}/1024\le t\le\sqrt{nk}/256 .
$$
例如，$m\le3k/64$，$\sqrt{(n-\ell)/A}\ge0.99\sqrt{nk}/256$，而 $\sqrt{n/k}\ge\sqrt{512}$，代入即得。故 $2t<n-k+1$。

**对插值系数的估计。** 先忽略取整并从 $i=1$ 开始。直接约分有
$$
       \prod_{\substack{1\le i\le b\\i\ne j}}
              \frac{i^2}{|i^2-j^2|}
              =\frac{2(b!)^2}{(b-j)!(b+j)!}\le2 .
$$
删去 $i=1,\ldots,m-1$ 的因子使它至多再乘
$$
        \frac{j^{2(m-1)}}{((m-1)!)^2}
          \le\left(\frac{ej}{m-1}\right)^{2(m-1)}
          \le\left(\frac{ej}{m}\right)^{2m}.
$$
最后一步因为 $(ej/x)^x$ 在 $0<x\le j$ 时递增。

分子向下取整只会减小乘积。每个分母最多减少一，原分母 $A|i^2-j^2|\ge2$。用 $-\ln(1-u)\le2u$ 于 $0\le u\le1/2$，取整损失至多为
$$
 \exp\left(\frac2A\sum_{\substack{i\ge m\\i\ne j}}
                  \frac1{|i^2-j^2|}\right)
 \le \exp\left(\frac{4(1+\ln(2j))}{Aj}\right)\le 2j .              \tag{5}
$$
确实，$i<j$ 部分至多为 $H_{j-1}/j$，$i>j$ 部分由部分分式求和为 $H_{2j}/(2j)$，$H_s$ 表示调和数。因此 $|\lambda_j|\le4j(ej/m)^{2m}$。

由 $\ell\ge8m$、$m\ge2$，
$$
 \begin{aligned}
 L &\le 4e^{2m}8^{-\ell}\sum_{j=m}^\infty j(m/j)^{\ell-2m}\\
   &\le 4e^{2m}8^{-\ell}\left(m+\frac{m^2}{\ell-2m-2}\right)
     \le 8m^2 e^{2m}8^{-\ell}<1 .
 \end{aligned}
$$
中间一步将首项之后的递减和以积分控制。于是引理 2 适用。这里取整损失和截去前 $m-1$ 个节点的损失都由 (3) 的二项式比值吸收。

## 5. 其余参数

**小 $k$。** 当 $2\le k<64$、$n\ge512k$，取 $\ell=0$，$r_j=1$，
$$
        t=\left\lfloor\sqrt{\frac{n}{128(k+1)}}\right\rfloor,\qquad
        s_j=(k+1)(1+128j^2),\qquad j=0,\ldots,t-1.
$$
各节点位于 $(k,n]$，且 $2t<n-k+1$。插值乘积的公共倍数 $k+1$ 消去。按[笔记 46 式 (3)](46_fixed_dimension_sos_rank.md)的乘积估计，$L\le e^{6/128}$，故 $L^2<2\le k$。因为 $k$ 在有界区间内，$t=\Omega(\sqrt{nk})$，引理 2 再次适用。

**$k$ 接近 $n$。** 现设 $n<512k$，记 $r=n-k$。若 $r<1024$，层数至少为一已经给出带绝对常数的 $\Omega(r+1)$。否则令
$$
                   k'=\lfloor r/512\rfloor,\qquad n'=r+k' .
$$
有 $2\le k'\le k$ 且 $n'\ge512 k'$。前面的构造给出 $\mathcal S(n',k')$ 的低层可行分布，层数为 $\Omega(\sqrt{n'k'})=\Omega(r+1)$，目标值小于 $k'$。把其余 $k-k'$ 个变量恒置为一。$\mathcal S(n,k)$ 的每条需求仍有 $r+1$ 个变量，若含固定变量，则逐点满足，若不含，则正是原来的一条需求。代入常量不会增加次数，所以延长后的分布可行，总目标严格小于 $k$。这证明了 (1) 的下界。

## 6. 在欧氏自诱导覆盖中的解释

设 $2\le k\le n$。对 $\mathcal S(n,k)$，给每个 $k-1$ 元集 $B$ 用多项式
$$
                       -1+2\prod_{i\in B}(z-i)^2 .
$$
在整数 $z=1,\ldots,n$ 上，其正号恰为 $[n]\setminus B$。行向量 $(1,z,\ldots,z^{2k-2})$ 和列系数向量给出严格整数分解。用[笔记 40 引理 3](40_quadratic_euclidean_self_cover.md)复制 $k$ 组查询，取 $b=\lceil\log_4 k\rceil$，便在 $2k+16b$ 维得到整数最优值恰为 $k$ 的单源实例，有
$$
                            n+k\binom n{k-1}
$$
个非源点。其中 $n$ 个是标签候选。

将引理 2 的分布放在标签上，所有查询点变量恒置为零。查询目标的覆盖需求还原为对称族需求。标签目标的覆盖要求为 $S\ge1$，由任一对称族需求及其余变量下界推出。所有从句长度至少 $n-k+1$，构造的层数在从句截断以下。第 5 节固定变量的情形也同理。因此这种欧氏实例的精确层数下界是 $\Omega(\min\{\sqrt{nk},n-k+1\})$，其中 $n$ 是标签数。总非源点数要用上面的公式换算。固定维下针对实际点数的结论仍用笔记 46。

## 7. 有限复核

[核验程序](../experiments/verify_symmetric_cover_rank.py)用有理数验证插值不等式和成本，在小规模例子上还按单项式基直接构造局部化矩阵，逐步作有理数消元验证半正定。较大的参数只需检查构造中的一元量。运行

~~~sh
python -B experiments/verify_symmetric_cover_rank.py
~~~
