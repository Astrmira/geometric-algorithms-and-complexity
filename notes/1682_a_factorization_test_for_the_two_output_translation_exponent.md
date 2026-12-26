# 1682　同时处理两种输出的平移表指数判据

2026-12-26 UTC · 手册第 2 问 · [熵公式](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) · [原构造](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　逐格最大化

沿用 1510 的四列表指数 $\gamma$。输入 $x=(a,b,c,z,t)\in\mathbb Z^5$，另有平移 $v\in\mathbb Z$。两种输出为 $F=b+c+z-a,\ I=F-a+t$。四组读数为
$$
 \begin{array}{ll}
 \mathcal L_a=(a,2a-t,a-v,2a-t-v), &\mathcal L_b=(b,b-v),\\
 \mathcal L_c=(c,2c-t,c-v,2c-t-v), &\mathcal L_z=(z,z-v).
 \end{array}
$$
表有 $S$ 个输入，每个有 $M\ge2$ 个不同平移，要求 $F,I$ 各自区分输入，每项读数在全表上至多有 $K$ 个取值。$\gamma$ 为 $(4\log K-\log S)/\log M$ 的下确界。

**定理。** 给定 $\beta>0$，有 $\gamma\ge\beta$ 当且仅当能一次选定 $\theta\in[0,1]$ 及每组内和为一的非负权 $w_L$，满足下述检验。对每项 $L$ 任给一个有限支撑整数概率函数 $p_L$。计算
$$
 A_{rs}=\sup_{F(x)=r,\ I(x)=s}
     \left(\sum_v \prod_L p_L(L(x,v))^{w_L/\beta}\right)^\beta.       \tag{1}
$$
零权因子省略。则存在两份整数概率 $u,d$ 使得
$$
                         A_{rs}\le u_r^\theta d_s^{1-\theta}          \tag{2}
$$
对全部 $r,s$ 同时成立。端点也省略零次幂因子。只要检验对任意有限输入盒、有限平移盒成立即可，此时只在盒内求和、取最大值，空格取零。

若 $x_i$ 是第 $i$ 组全部含 $v$ 项的总权，$s_*=\sum x_i$，可再加上
$$
                \beta\le s_*-x_i\le2\qquad(i=a,b,c,z),\qquad
                            x_b=x_z.                               \tag{3}
$$
因此当 $\beta$ 接近二时，四个平移总权都必须接近 $2/3$。右侧上限也适用于把带负号的 $a$ 选为特殊列的情形。

## 2　同一组权必须适用于所有分布

下文用二进熵。对任意有限支撑联合律，记 $X=(a,b,c,z,t), V=v$。由 1510 的公式，$\gamma\ge\beta$ 等价于
$$
      \min(H(F),H(I))+\beta H(V\mid X)
                           \le\sum_i\max_{L\in\mathcal L_i}H(L).     \tag{4}
$$
$H(V\mid X)=0$ 的情形由 $F$ 是四个原列的函数直接成立。将左减右写成
$$
      \theta H(F)+(1-\theta)H(I)+\beta H(V\mid X)-\sum_Lw_L H(L)     \tag{5}
$$
在参数多面体上的最小值。任取有限多份分布，若没有同一组参数令各自的 (5) 均非正，则其值向量构成的紧凸集与非正正交象限严格分离。分离向量非负，可近似为非负整数比例。由此有一个非负整数线性组合在整个参数集上严格为正。各分布按这些重数独立拼接，所有熵及条件熵相加。用一个共同的整数线性型保持有限输入、平移和各读数取值的区别，即得一维反例。矛盾。由紧性可取通用参数。交换 $b,z$ 后平均可令相应权相同。

把一个原列取为均匀的 $0,\ldots,n-1$，其他原列及 $t$ 置零，独立取同范围的 $V$。两输出熵均为 $\log n$，特殊列的每个读数熵至多 $\log(3n)$，其余只付平移权。令 $n$ 趋于无穷得 (3) 的下限。

反向取 $r\in\{1,\ldots,m\}$，令 $D=2\mathbf e_r$，$w\in\{0,1,2,3\}^m$ 且 $w_r\ge2$，均匀抽允许的 $(r,w)$。特殊列为 $w$，其余三列、$t,V$ 为 $D$。特殊列的读数各至多 $4^m$ 种，因为 $w-\mathbf e_r,w-2\mathbf e_r$ 仍在同一盒内。其他列未移时只付 $\log m$，移后为零。特殊列为正号时两码都是 $D+w$，唯一至少四的坐标给出 $r$。特殊列为 $a$ 时两码为 $3D-w,4D-2w$，均由唯一的正坐标恢复 $r$，再恢复 $w$。故两码熵都是 $2m+\log m-1$。代入 (5)，有 $(s_*-x_i-2)\log m\le1$，得上限。独立拼接及这个向量例子都可以用上述线性型压缩。

## 3　消去联合概率

先限于有限盒，固定参数。用 $-H(L)=\sup_{p_L}\mathbb E\log p_L(L)$。检验 (5) 对每份律非正，等价于对每组 $p_L$ 将这些对数项代入后仍对每份律非正。给定 $X$，对条件分布用
$$
            \max_\pi\{\beta H(\pi)+\sum_v\pi_v\log q_v\}
                     =\beta\log\sum_v q_v^{1/\beta}.
$$
这是相对熵非负，零值使用支撑约定。再给定 $(F,I)$，选择最优的 $X$。故剩下的最大化为
$$
   \max_P \left\{\theta H(P_1)+(1-\theta)H(P_2)
                         +\sum_{r,s}P_{rs}\log A_{rs}\right\},     \tag{6}
$$
$P$ 遍历正格上的概率，$P_1,P_2$ 为两边缘。没有正格时 (2) 自动成立。

若有 (2)，再用相对熵即得 (6) 非正。反之取极大者，其两边缘记为 $u,d$。带正权的边缘在每个正格的相应端点都非零，否则向该格混入质量 $\epsilon$ 所得的 $\epsilon\log(1/\epsilon)$ 增益占优。向任一正格混入质量的一阶导数非正，即
$$
       \log A_{rs}-\theta\log u_r-(1-\theta)\log d_s
                              \le \text{式 (6) 的值}.
$$
得 (2)。最后令盒子递增，沿子序列使两边缘逐项收敛，极限质量至多一，补足后保持各个上界。反向从 (1) 的全域检验到有限盒由单调性给出。$\square$

当 $\theta=1$，检验恰为 $\sum_r\sup_s A_{rs}\le1$。允许中间权重时，(2) 仍保留两个输出的限制。该等价不要求预先选定每条记录的平移数，也没有丢弃任何一个平方项。

<a id="english"></a>

# A factorization test for the translation exponent with two outputs

Use the four lists $\mathcal L_i$, outputs $F,I$, and table exponent $\gamma$ defined above. For $\beta>0$, the inequality $\gamma\ge\beta$ holds exactly when there are fixed nonnegative weights $w_L$ summing to one in each list and a fixed $\theta\in[0,1]$ with the following property. For every choice of finitely supported integer probability masses $p_L$, the matrix (1) admits the majorant (2) by two probability masses $u,d$. Ignore factors with exponent zero. Equivalently one can run the test in every finite box of inputs and translations, taking an empty maximum to be zero. The weights can also be required to satisfy (3), where $x_i$ is the total weight on translated entries in list $i$ and $s_*=\sum x_i$.

By [1510](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) the condition on $\gamma$ is equivalent to (4) for every finite law. At zero conditional entropy this follows directly by reading $F$ from the original columns. Its left side minus its right side is the minimum of (5) on a compact product of simplices. For any finite collection of laws there are parameters making every difference (5) nonpositive. Otherwise the compact convex set of value vectors is strictly separated from the nonpositive orthant. Approximate the separating normal by a nonnegative rational vector and clear denominators. The resulting integer combination of (5) is strictly positive at every parameter. Concatenating independent copies with these multiplicities adds all the entropies. One common integer linear functional preserving distinctions in each finite set of inputs, translations and readings returns this example to dimension one, contradicting (4). Compactness now gives universal weights. Average after swapping $b,z$.

To prove (3), take a single column uniform on the first $n$ nonnegative integers, the others and $t$ zero, with an independent translation uniform on the same interval. Both outputs have entropy $\log n$, and each reading of the active column costs at most $\log(3n)$. Letting $n$ grow gives the lower bound. For the reverse bound choose $(r,w)$ uniformly with $1\le r\le m$, $w\in\{0,1,2,3\}^m$ and $w_r\ge2$. Put $D=2\mathbf e_r$. Use $w$ in column $i$ and $D$ everywhere else, including $t,V$. Every reading in column $i$ costs at most $2m$ bits since $w-\mathbf e_r,w-2\mathbf e_r$ stay in the box. The other three columns cost at most $(3-s_*+x_i)\log m$ altogether. For a positive column both outputs equal $D+w$, identifying $r$ at the unique coordinate at least four. For column $a$ the outputs $3D-w,4D-2w$ each identify $r$ at the unique positive coordinate. Both recover $w$ and have entropy $2m+\log m-1$. This proves the upper bound as $m$ grows.

In finite boxes replace each negative entropy by $\sup_{p_L}\mathbb E\log p_L(L)$. At fixed $p_L$ and fixed $X$, the entropy variational formula in Section 3 maximizes over the conditional distribution of $V$. Conditional on $(F,I)$ one may then take the best input. This gives exactly (6) over probability matrices supported on the positive entries, with marginals $P_1,P_2$. If (2) holds, relative entropy gives a nonpositive value. Conversely take a maximizing matrix with marginals $u,d$. Every marginal of positive weight is positive at its end of every available entry. Otherwise mixing in mass $\epsilon$ gives a leading gain of order $\epsilon\log(1/\epsilon)$. Differentiating towards the unit mass at $(r,s)$ shows that $\log A_{rs}-\theta\log u_r-(1-\theta)\log d_s$ is at most (6), with zero-weight terms omitted. This proves (2) when (6) is nonpositive. Empty support is trivial. On increasing boxes take pointwise subsequential limits of both marginals and fill any missing mass. Restriction in the opposite direction follows from monotonicity. For $\theta=1$ the test reduces to $\sum_r\sup_s A_{rs}\le1$.
