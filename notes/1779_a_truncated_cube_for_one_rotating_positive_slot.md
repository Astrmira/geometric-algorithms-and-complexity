# 1779　截断四进盒，同时压缩普通位置和平方位置

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [三块补齐](1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md#main) · [穷举](../experiments/handbook_20261223/rotating_truncated_cube.py) · [English proof](#english)

<a id="main"></a>

取常数 $0<r<1/2$。令 $m$ 充分大，$d=\lfloor rm\rfloor$，定义
$$
 \mathcal A_m(d)=\left\{w\in\{0,1,2,3\}^m:
                   |\{j:w_j\ge2\}|\le d\right\},\qquad
 A_m=|\mathcal A_m(d)|,\quad B_m=|\mathcal A_m(d-1)|.
$$
用 $w\in\mathcal A_m(d)$，选 $i$ 使 $w_i\ge2$，令 $x=2\mathbf e_i$。三个正号槽中任意一个作特殊槽，取 $w$，其余槽包括负号槽 $a$ 和辅助槽 $t$ 都取 $x$。本块平移唯一，也取 $x$。

**引理。** 两码 $F=b+c+z-a$ 和 $I_*=F-a+t$ 在本块均为 $w+x$，从唯一至少四的坐标恢复 $i,w$。包括 $2c-t$ 和 $2a-t$ 在内，各个位置的值数上界如下。

| 槽组 | 原位 | 移后 |
| --- | ---: | ---: |
| 特殊正号槽 | $A_m$ | $B_m$ |
| 每个其余槽 | $m$ | $1$ |

本块记录数 $D_m$ 满足
$$
 \frac{D_m}{m A_m}=r+O(1/m),\qquad
 \frac{B_m}{A_m}=\frac{r}{1-r}+O(1/m).                               \tag{1}
$$

**证明。** $w-x$ 少一个高位数字。若 $c$ 特殊，平方位置移前移后分别为
$$
                         2(w-\mathbf e_i),\qquad 2(w-2\mathbf e_i).
$$
括号内第一个词仍属于 $\mathcal A_m(d)$，第二个属于 $\mathcal A_m(d-1)$。其它位置直接成立。

按高位个数计数，
$$
 A_m=2^m\sum_{k=0}^d\binom mk,\quad
 B_m=2^m\sum_{k=0}^{d-1}\binom mk,\quad
 D_m=2^m\sum_{k=0}^d k\binom mk .
$$
以 $\binom md$ 为单位倒序求和，相邻比 $(d-j)/(m-d+j+1)$ 至多某个固定 $\rho<1$，与 $r/(1-r)$ 相差 $O((j+1)/m)$。前 $j$ 项的比值乘积与 $(r/(1-r))^j$ 相差 $O(j^2\rho^{j-1}/m)$。几何尾项指数小，故前两和之比给出 (1) 的第二式。又以这些二项式系数作权时 $d-k$ 的均值为 $O(1)$，得第一式。$\square$

## 平移补偿后的最优截断比例

记 $\lambda=\beta_G/3$。设轮换中每个正号槽承担的特殊块数只差常数。每块的记录损失为 $-\ln r+O(1/m)$，平移后位置数减少 $\chi=\ln((1-r)/r)$ 个自然对数单位，误差 $O(1/m)$。均摊到三个正号槽，每块能多给平移 $\chi/3$ 个单位，具体取整见 1780。故扣除这部分后的费用为
$$
      -\ln r-\lambda\chi=-(1-\lambda)\ln r-\lambda\ln(1-r).
$$
它在 $r=1-\lambda$ 处唯一最小，等于二元熵
$$
                         \mathcal H(r)=-r\ln r-(1-r)\ln(1-r).
$$
这里用自然对数。这个最小值只针对上述截断比例的选择。

<a id="english"></a>

# A truncated cube for one rotating positive slot

Fix $0<r<1/2$. For large $m$ put $d=\lfloor rm\rfloor$ and define
$$
 \mathcal A_m(d)=\left\{w\in\{0,1,2,3\}^m:
                   |\{j:w_j\ge2\}|\le d\right\},\qquad
 A_m=|\mathcal A_m(d)|,\quad B_m=|\mathcal A_m(d-1)|.
$$
Take $w\in\mathcal A_m(d)$ and $i$ with $w_i\ge2$. Put $x=2\mathbf e_i$. Make any of the three positive slots special, setting it to $w$. All other slots including $a,t$ and the unique translation in this block are $x$.

**Lemma.** Both $F=b+c+z-a$ and $I_*=F-a+t$ equal $w+x$ on the block. The unique coordinate at least four recovers $i,w$. The bounds below include $2c-t$ and $2a-t$.

| Slot group | Before | After |
| --- | ---: | ---: |
| Special positive slot | $A_m$ | $B_m$ |
| Each remaining slot | $m$ | $1$ |

The record count $D_m$ satisfies
$$
 \frac{D_m}{m A_m}=r+O(1/m),\qquad
 \frac{B_m}{A_m}=\frac{r}{1-r}+O(1/m).                               \tag{1}
$$

**Proof.** The word $w-x$ has one fewer high digit. When $c$ is special the square position before and after translation is respectively
$$
                         2(w-\mathbf e_i),\qquad 2(w-2\mathbf e_i).
$$
The first word inside parentheses belongs to $\mathcal A_m(d)$ and the second to $\mathcal A_m(d-1)$. The other positions are immediate.

Counting high digits gives
$$
 A_m=2^m\sum_{k=0}^d\binom mk,\quad
 B_m=2^m\sum_{k=0}^{d-1}\binom mk,\quad
 D_m=2^m\sum_{k=0}^d k\binom mk .
$$
Sum backwards in units of $\binom md$. The successive ratios $(d-j)/(m-d+j+1)$ are bounded above by a fixed $\rho<1$ and differ from $r/(1-r)$ by $O((j+1)/m)$. The product of the first $j$ ratios differs from $(r/(1-r))^j$ by $O(j^2\rho^{j-1}/m)$. The geometric tail is exponentially small, which proves the second estimate in (1). The mean of $d-k$ under these binomial weights is $O(1)$, giving the first. $\square$

## Optimizing the truncation after translation compensation

Put $\lambda=\beta_G/3$. Suppose the counts of special blocks per positive slot differ by a bounded amount. Each block costs $-\ln r+O(1/m)$ in records and saves $\chi=\ln((1-r)/r)$ natural log units in the translated count up to $O(1/m)$. Averaged over the three slots this permits $\chi/3$ extra log units of translations per block, with rounding detailed in 1780. The resulting cost is
$$
          -\ln r-\lambda\chi=-(1-\lambda)\ln r-\lambda\ln(1-r).
$$
Its unique minimum is at $r=1-\lambda$, with value
$$
                         \mathcal H(r)=-r\ln r-(1-r)\ln(1-r).
$$
This optimality concerns the truncation parameter in this family.
