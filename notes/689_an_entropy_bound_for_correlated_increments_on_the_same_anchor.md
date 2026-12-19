# 689　共用一个锚点的相关增量的熵界

2026-12-19 · [English proof](#english) · [等差列的方向熵](275_progressions_sparse_supports_and_entropy.md) · [四位置计数](690_the_seven_fourths_exponent_for_four_translated_positions.md#main)

<a id="main"></a>

## 1　结论

本篇随机变量均有限支撑，熵用二进对数。下面只需实数的加法。独立和的基本工具可参见 [Tao 的熵和集论文](https://arxiv.org/abs/0906.4387)，用到的形式在此给出证明。

**引理 1。** 给定随机变量 $V$、实随机变量 $B$ 及 $s$ 个由 $V$ 确定的实增量 $D_i$。$s$ 固定。若 $h\ge 4$、$c\ge0$，满足
$$
            H(B\mid V)\ge h-c,\quad H(B)\le h,\qquad
                             H(B+D_i)\le h \quad(1\le i\le s),
$$
则
$$
          H\!\left(2B+\sum_{i=1}^s D_i\right)
                   \le h+O_s\!\left(\frac{h}{\log h}+(1+c)h^{2/3}\right).
                                                                    \tag{1}
$$
尤其 $c=O(1)$ 时右侧为 $h+O_s(h/\log h)$，常数也允许依赖 $c$。增量之间可以完全相关。因条件只给出 $B+D_i$ 的熵界，将锚点改成 $2B$ 需要额外论证。

<a id="tools"></a>

## 2　独立和的三个估计

对独立的 $X,Y,Z$ 有
$$
\begin{aligned}
 H(X-Z)&\le H(X-Y)+H(Y-Z)-H(Y),\\
 H(X+Y+Z)&\le H(X+Y)+H(Y+Z)-H(Y).
\end{aligned}
$$
第一式考虑 $(X-Y,Y-Z)$，它决定 $X-Z$，给定 $X,Z$ 后仍有 $H(Y)$ 的熵。第二式由 $I(X;X+Y+Z)\le I(X;X+Y)$ 得到。

若 $X,Y,Z$ 独立同分布，$h_0=H(X)$，$\Delta=H(X+Y)-h_0$，则
$$
                         H(2X-Y)\le h_0+4\Delta .                  \tag{2}
$$
第一式以 $-Z$ 为中介给 $H(X-Y)\le h_0+2\Delta$。第二式给 $H(X-Z-Y)\le h_0+3\Delta$。观察 $X+Z,X-Z-Y$ 就知道 $2X-Y$，给定 $X$ 后这两项恢复 $Z,Y$。所以
$$
 H(2X-Y)-h_0=I(X;2X-Y)\le H(X+Z)+H(X-Z-Y)-2h_0\le4\Delta .
$$
再取与它们独立的 $A$，若 $H(Y+A)\le h_0+\Delta$，以 $Y$ 为中介得
$$
                           H(2X+A)\le h_0+5\Delta.                 \tag{3}
$$

<a id="copies"></a>

## 3　给定锚点后独立重抽

给定 $B$，分别从各 $D_i\mid B$ 的分布独立重抽许多次，全部重抽量与 $V$ 条件独立。单个重抽量 $Y$ 满足
$$
              I(B;Y)\le c,\qquad I(B+Y;Y)\le c
$$
因为 $H(B\mid Y)=H(B\mid D_i)\ge h-c$，且 $B+Y$ 与 $B+D_i$ 同分布。

对任意 $l$ 个这样的重抽量 $Y_1,\ldots,Y_l$，有
$$
       H(B+Y_1+\cdots+Y_l)\le h+\tfrac12 l(l+1)c.                 \tag{4}
$$
加入第 $j$ 项时，熵增至多 $I(Y_j;B+\sum_{a\le j}Y_a)$。把观测换成 $(B+Y_j,Y_1,\ldots,Y_{j-1})$，上界至多
$$
  c+ I((Y_1,\ldots,Y_{j-1});B,Y_j)
     = c+I((Y_1,\ldots,Y_{j-1});B)\le jc .
$$
等号用给定 $B$ 后独立，末步用联合熵次可加和给定 $B$ 后熵可加。此处没有假设重抽量无条件独立。

记 $N_{i,m}$ 为第 $i$ 类的 $m$ 项重抽和，$a_i(m)=H(N_{i,m}\mid B)$。独立相加的熵单调，故 $a_i(m)$ 不减。又 $a_i(m)\le H(B+N_{i,m})$。对足够大的 $h$，在 $1,2,4,\ldots$ 中取 $2m\le h^{1/3}$，由 (4) 和望远镜求和可使
$$
              \sum_i (a_i(2m)-a_i(m))
                   =O_s((h+c h^{2/3})/\log h).                   \tag{5}
$$
有界 $h$ 时 (1) 也由 $H(D_i)\le H(B)+H(B+D_i)\le 2h$ 直接得到。

<a id="finish"></a>

## 4　把原来的相关增量一次加入

简记 $N_i=N_{i,m}$，$N=\sum_i N_i$，$S=\sum_i D_i$。逐个固定 $B$ 后，在 (3) 中用两个独立的 $m$ 项和及原增量 $D_i$。所需条件由 $m+1\le 2m$ 和给定 $B$ 后独立得到。再平均即
$$
       H(2N_i+D_i\mid B)-H(N_i\mid B)
                                  \le5(a_i(2m)-a_i(m)).
$$
令 $T=2(B+N)+S$。给定 $V$ 时 $S$ 固定，故
$$
                    H(T\mid V)\le H(B+N)\le h+O_s(c m^2).
$$
给定 $B$ 后，整份 $(2N_i+D_i)_i$ 决定 $T$。因 $D_i$ 由 $V$ 决定，给定 $B,V$ 后各项独立。因此
$$
\begin{aligned}
 I(T;V)&\le I(B;V)+ I((2N_i+D_i)_i;V\mid B)\\
       &\le c+\sum_i \big[H(2N_i+D_i\mid B)-H(N_i\mid B)\big].
\end{aligned}
$$
这由 (5) 控制。最后给定 $N$，$2B+S$ 和 $T$ 只差固定量，而
$$
        I(2B+S;N)\le I(B,V;N)=I(B;N)\le smc .
$$
最后一步仍按给定 $B$ 后独立，观察全部重抽量即可。故 $H(2B+S)\le H(T)+smc$，得 (1)。$\square$

<a id="english"></a>

## English proof

All variables have finite support and entropy uses base two. We give the elementary entropy estimates used below. See also [Tao on sumsets and Shannon entropy](https://arxiv.org/abs/0906.4387).

Let $B$ be real, and let $D_1,\ldots,D_s$ be real functions of $V$ with $s$ fixed. Suppose $h\ge4$, $c\ge0$, $H(B\mid V)\ge h-c$, $H(B)\le h$ and $H(B+D_i)\le h$ for every $i$. Then
$$
          H(2B+\textstyle\sum_i D_i)
                  \le h+O_s(h/\log h+(1+c)h^{2/3}).
$$
The increments can be arbitrarily dependent.

For independent $X,Y,Z$,
$$
 H(X-Z)\le H(X-Y)+H(Y-Z)-H(Y),\qquad
 H(X+Y+Z)\le H(X+Y)+H(Y+Z)-H(Y).
$$
For the first, the pair of differences determines $X-Z$ and retains entropy $H(Y)$ given $X,Z$. For the second, adding independent noise reduces the information on $X$. If these variables are identically distributed, write $h_0=H(X)$ and $\Delta=H(X+Y)-h_0$. The first inequality through $-Z$ gives $H(X-Y)\le h_0+2\Delta$, then the second gives $H(X-Z-Y)\le h_0+3\Delta$. The pair $X+Z,X-Z-Y$ determines $2X-Y$ and recovers $Z,Y$ given $X$. Thus
$$
 H(2X-Y)-h_0=I(X;2X-Y)\le H(X+Z)+H(X-Z-Y)-2h_0\le4\Delta.
$$
For an independent $A$ with $H(Y+A)\le h_0+\Delta$, the first inequality through $Y$ now gives $H(2X+A)\le h_0+5\Delta$.

Given $B$, resample from each $D_i\mid B$ independently, also independently of $V$ conditionally on $B$. A resample $Y$ has $I(B;Y),I(B+Y;Y)\le c$ since $H(B\mid Y)=H(B\mid D_i)\ge h-c$ and $B+Y$ has the law of $B+D_i$. For any list of $l$ resamples,
$$
                  H(B+Y_1+\cdots+Y_l)\le h+l(l+1)c/2 .
$$
Indeed the $j$-th increment is at most $I(Y_j;B+\sum_{a\le j}Y_a)$. Revealing $B+Y_j$ and the previous list instead bounds it by $c+I(Y_{<j};B,Y_j)=c+I(Y_{<j};B)\le jc$. Here conditional independence and subadditivity give the last step. The resamples need not be unconditionally independent.

Let $N_{i,m}$ be the sum of $m$ resamples of type $i$ and $a_i(m)=H(N_{i,m}\mid B)$. These entropies are nondecreasing and at most $H(B+N_{i,m})$. Telescoping over powers of two with $2m\le h^{1/3}$ gives a common $m$ with
$$
          \sum_i(a_i(2m)-a_i(m))=O_s((h+c h^{2/3})/\log h).
$$
For bounded $h$ use $H(D_i)\le H(B)+H(B+D_i)\le2h$ directly.

Write $N_i=N_{i,m}$, $N=\sum_i N_i$ and $S=\sum_iD_i$. Conditional on $B$, apply the estimate for $2X+A$ with two independent $m$-term sums and the original $D_i$. The hypothesis holds since $m+1\le2m$. Averaging gives
$$
              H(2N_i+D_i\mid B)-H(N_i\mid B)
                                \le5(a_i(2m)-a_i(m)).
$$
Put $T=2(B+N)+S$. Given $V$, $S$ is fixed, so $H(T\mid V)\le H(B+N)\le h+O_s(cm^2)$. Given $B$, the vector $(2N_i+D_i)_i$ determines $T$, and its entries are independent given $B,V$. Thus
$$
 I(T;V)\le I(B;V)+I((2N_i+D_i)_i;V\mid B)
       \le c+\sum_i[H(2N_i+D_i\mid B)-H(N_i\mid B)] .
$$
Finally $I(2B+S;N)\le I(B,V;N)=I(B;N)\le smc$ by revealing all resamples. Conditional on $N$, $2B+S$ is a translate of $T$. Hence $H(2B+S)\le H(T)+smc$, proving the bound.
