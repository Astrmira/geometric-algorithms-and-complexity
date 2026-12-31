# 2435　不要求标记很少相交，按出现频率的顺序拆成小块

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2431](2431_random_exposure_for_local_independence.md) · [有限核验](../experiments/handbook_20261223/random_exposure_multiple_exits_and_uniform_word_layers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一份标记可以重新分块

沿用 [2431](2431_random_exposure_for_local_independence.md#s1)，仍只要求每份标记用至多 $k$ 个位置。这里 $k$ 固定，**不假设** $D_0,D_1$ 小。给参数 $L\ge2$，每位的字母数改记为 $l\ge2$。令 $p_v=\Pr(v\in e)$，忽略零概率位置。给标记任意概率。下面所有分类和块只按标记分布选取，与词的分布无关。

**引理。** 标记可分为 $O_k(1)$ 类。每类有一个位置集 $U$ 及一份非空位置块的清单 $\mathcal C$，使

* $|U|\le k L^a$，每个位置属于至多 $C_k L^{ka}$ 个清单块，$a\le 1/(100(k+1)^2)$；
* 类中每个 $e$ 把 $e\setminus U$ 拆成至多 $k$ 个有序不交块 $C_1,\ldots,C_s$，均在清单内。$e\cap U$ 暂不读；
* 在每一类，各以概率 $q=L^{-c}$ 独立先读 $U$ 外的位置，记已读信息为 $\mathcal A$。可以取只依赖于 $k$ 的 $c>0$，使对任意词 $Z$ 及附加比特 $J$，
$$
  \mathbb E D\left(
       \mathcal L(Z_{e\setminus U}\mid\mathcal A,J)\
           \Big\Vert\ \bigotimes_{\nu=1}^s\mathcal L(Z_{C_\nu}\mid\mathcal A)
                    \right)\le C_k\ln(2l)L^{-c}.                   \tag{1}
$$
如 [2431](2431_random_exposure_for_local_independence.md#s1)，式中条件律对固定标记计算。先按已给的标记概率选类及标记，再独立抽词和该类的先读位置，最后对所有选择取平均。空串约定为常量。各类概率不必有下界。

<a id="s2"></a>

## 2　哪几个位置合在一起

令 $K=100(k+1)^2$。预先在 $(0,1]$ 内取 $k^2+1$ 个互不相交的开区间 $(a,b)$，$b=Ka$，例如用
$$
           a=(2K)^{-j}/K,\quad b=(2K)^{-j},\qquad 0\le j\le k^2 .
$$
对每份标记，检查其各 $v$ 的 $p_v$ 及任意不同两位的 $\Pr(u\in e\mid v\in e)$，总共至多 $k^2$ 个数。取第一对使这些数均不在 $(L^{-b},L^{-a})$ 的参数，按选中的参数分组。

固定一组，置 $U=\{v:p_v\ge L^{-a}\}$，大小满足要求。组中标记用到的其余位置都有 $p_v\le L^{-b}$。在 $U$ 外画图，当相互给定一位后另一位出现的概率均至少为 $L^{-a}$ 时连边。最大度至多 $kL^a$。所有大小至多 $k$ 的连通集构成清单。由一个位置起步，每次从已取某位的邻居中加一位，故每位至多参与 $C_k L^{ka}$ 个块。

对每份标记取 $e\setminus U$ 的诱导连通分量，按各分量内 $p_v$ 最大值**从小到大**排列，平局任意固定。固定一个可能的块 $C$，选出其最大概率位 $v=v(C)$。若 $u$ 出现在它以前的某块，则 $p_u\le p_v$，故
$$
                   \Pr(u\in e\mid v\in e)\le L^{-b}.                \tag{2}
$$
否则由选组规则该概率至少为 $L^{-a}$，反向条件概率只会更大，两位应当相连。这里条件概率一律用最初的标记分布。

<a id="s3"></a>

## 3　只用较早的块与当前块比较

按 [2431 第 3 节](2431_random_exposure_for_local_independence.md#s3) 展开 (1)。先计附加比特。设本组的概率为 $w$，两个独立标记都在本组、且在 $U$ 外相交的概率不超过 $kwL^{-b}$，因为固定第一个后检查它用到的每一位即可。把 [2431 式 (2)](2431_random_exposure_for_local_independence.md#s2) 用于组内归一化分布的 $e\setminus U$，再乘回 $w$，比特贡献至多
$$
                  \tfrac12\ln 2\,q^{-k/2}\sqrt{kwL^{-b}} .
$$

余下的条件总相关恰为链式展开中各块与其前面各块的条件互信息之和。给定 $C$，记它作为本组一个分量出现的概率为 $w_C$。只算 $w_C>0$ 的情形。先固定一份含此块的组内标记，记它在 $C$ 之前用到的位置集为 $A$。独立再抽第二份标记，要求它也在本组且含同一分量 $C$，并且其较早位置集与 $A$ 相交。该概率不超过
$$
                    \sum_{u\in A}\Pr(u,v\in e)
                                      \le k p_v L^{-b}.
$$
用 (2) 即可。故两个独立标记**都**在本组含该分量且之前相交的概率至多 $w_C k p_v L^{-b}$。

在 [2431 式 (2)](2431_random_exposure_for_local_independence.md#s2) 取 $g(S)=H(Z_C\mid Z_S)$，值域长度至多 $k\ln l$，补进的集合按含该分量的条件分布选择此前的位置。乘回 $w_C$ 再对清单求和，本组至多贡献
$$
       \tfrac12 k\ln l\, q^{-k/2}\sqrt{kL^{-b}}
                  \sum_C\sqrt{w_Cp_{v(C)}}
         \le C_k\ln l\,q^{-k/2} L^{(ka-b)/2}.
$$
最后用 $\sum_C w_C\le k$ 及 $\sum_C p_{v(C)}\le C_k L^{ka}\sum_v p_v$。取 $c$ 为预设各 $a$ 的最小值，$q=L^{-c}$，再合计所有组，得到 (1)。$\square$

按频率排序是为了只在 (2) 用到的方向上要求条件概率很低。若按相反顺序读，一个罕见位置可能总会带来某个常见位置。
