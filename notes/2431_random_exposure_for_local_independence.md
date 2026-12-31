# 2431　随机先读少数位置，稀疏标记上看到的词接近条件独立

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [有限核验](../experiments/handbook_20261223/random_exposure_multiple_exits_and_uniform_word_layers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两个相交概率

取有限位置集 $V$，随机标记 $e$ 给出一个至多有 $k$ 个位置的子集。可给子集附加标签或允许重复。令 $p_i=\Pr(i\in e)$。用独立同分布的 $e,e'$ 定义
$$
 \begin{aligned}
      D_0&=\Pr(e\cap e'\ne\varnothing),\\
      D_1&=\sum_{i:p_i>0}p_i\Pr((e\cap e')\setminus\{i\}\ne\varnothing
                                         \mid i\in e,\ i\in e').
 \end{aligned}
$$
若 $\max_i p_i\le\delta$，且对 $i\ne j,p_i>0$ 有 $\Pr(j\in e\mid i\in e)\le\delta$，则 $D_0\le k\delta,\ D_1\le k(k-1)\delta$。

给任意联合分布的词 $Z=(Z_i)_{i\in V}$，每位至多有 $L\ge2$ 种值。再给一个可与整份词相关的比特 $J$。标记与 $(Z,J)$ 独立。任意固定 $0<q<1$，独立地以概率 $q$ 把各位置纳入 $R$，记 $\mathcal A=(R,Z_R)$。对给定 $e$，记
$$
         P_{e,\mathcal A,J}=\mathcal L(Z_e\mid\mathcal A,J),\qquad
         Q_{e,\mathcal A}=\bigotimes_{i\in e}\mathcal L(Z_i\mid\mathcal A).
$$
用自然对数，$D$ 为相对熵。下式中的期望也取遍标记，允许它碰到 $R$。

**引理。** 有
$$
 \boxed{\quad
  \mathbb E D(P_{e,\mathcal A,J}\Vert Q_{e,\mathcal A})
    \le B(q):=\tfrac12\ln 2\sqrt{q^{-k}D_0}
                +\tfrac12\ln L\sqrt{kq^{1-k}D_1} .\quad}            \tag{1}
$$
因此平均一范数距离至多 $\sqrt{2B(q)}$。接近的是先看了一些位置之后的条件分布。可以有所有位置都相同的词，不要求未读之前各位独立。

<a id="s2"></a>

## 2　把一个随机集合补进已读位置

取与 $R$ 独立的随机集合 $a$，大小至多 $l$。$R\cup a$ 的分布相对于 $R$ 的密度为
$$
                 f(S)=\mathbb E_a\,{\bf1}_{a\subseteq S} q^{-|a|}.
$$
因为固定 $a$ 后，合并的分布就是强制 $a$ 已被读到的条件分布。对另一独立副本 $a'$，
$$
             \mathbb E f(R)^2
               =\mathbb E_{a,a'} q^{-|a\cap a'|}
                  \le 1+q^{-l}\Pr(a\cap a'\ne\varnothing).
$$
于是对任何值域长度至多 $C$ 的函数 $g$，
$$
     |\mathbb E g(R)-\mathbb E g(R\cup a)|
                 \le \tfrac C2\sqrt{q^{-l}\Pr(a\cap a'\ne\varnothing)} .      \tag{2}
$$
只须将函数平移到以零为中心，再用 Cauchy。

<a id="s3"></a>

## 3　先抹掉比特，再拆开各位

固定标记后，(1) 左边对其余变量的平均值等于
$$
       I(J;Z_e\mid\mathcal A)+
           \sum_{i\in e}H(Z_i\mid\mathcal A)-H(Z_e\mid\mathcal A).
$$
对第一项，在 (2) 中用 $a=e$ 和 $g(S)=H(J\mid Z_S)$，得到第一份预算。其余项由链式法则至多为
$$
           \sum_{i\in e} I(Z_i;Z_{e\setminus\{i\}}\mid\mathcal A).
$$
先固定 $i$，在包含 $i$ 的条件下抽取 $e$，取 $a=e\setminus\{i\}$，$g(S)=H(Z_i\mid Z_S)$，值域长度至多 $\ln L$。再乘 $p_i$ 相加，用 $\sum_i p_i\le k$ 及 Cauchy，即得第二份预算。

一范数结论可按两分法直接验证。将 $P\ge Q$ 与剩下的项分开，在两类上各用对数和不等式，余下二元相对熵作为第一概率的函数，二阶导数至少为四，在两概率相等时函数值与一阶导数均为零。因此 $D(P\Vert Q)\ge\|P-Q\|_1^2/2$。再用 Cauchy 即可。$\square$
