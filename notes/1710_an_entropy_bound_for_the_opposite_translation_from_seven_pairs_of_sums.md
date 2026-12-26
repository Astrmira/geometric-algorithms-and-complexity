# 1710　七对重抽和给出的反向平移熵界

2026-12-26 UTC · 手册第 2 问 · [相关增量](689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#main) · [同一条外弦](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#main) · [有限核验](../experiments/handbook_20261223/opposite_translation_and_outer_chords.py) · [English proof](#english)

<a id="main"></a>

本篇需要的是集合大小不对称时的估计。和与第一项各有约 $q^2$ 个取值，第二项只有 $q$ 个。对不同的差还要知道它各自能用多少种第二项来表示。

## 1　熵估计

所有熵以二为底。在交换群中任取有限支撑的联合律 $(B,D)$。若
$$
  H(B), H(B+D)\le m,\qquad H(D)\le l,\qquad c=m+l-H(B,D),
$$
则 $c\ge0$ 且
$$
       7\big(H(B-D)-m\big)
               \le 2(m-l)+Kc,\qquad K=\frac{6611729}{27720}<239.       \tag{1}
$$
这里 $B,D$ 可以相关，无均匀性要求。

给定 $B$，从 $D\mid B$ 独立重抽 $D_1,D_2,\ldots$，也与原 $D$ 条件独立。记
$$
 S_j=\sum_{i=1}^jD_i,\qquad a_j=H(S_j\mid B),\qquad
 A_j=H(B+S_j),\qquad C_j=j\max\{1,\sum_{i=1}^{j-1}1/i\}.
$$
先证
$$
                     a_1\ge l-c,\qquad a_j\le A_j\le m+C_jc.        \tag{2}
$$
第一式因为 $a_1=H(B,D)-H(B)$。第二式左半由条件化。为证右半，写 $b=H(B)$，$e=I(B;D)$，有 $(m-b)+e\le c$。对 $T=B+S_j$，由交换对称及条件熵次可加，
$$
\begin{aligned}
 j I(T;D_j)
 &\le j H(D)-H(D_1,\ldots,D_j\mid T)\\
 &= A_j-b+je .
\end{aligned}
$$
等式用到 $T$ 与全体 $D_i$ 一起能还原 $B$。又 $A_j-A_{j-1}\le I(T;D_j)$，减去的非负项为 $I(B+S_{j-1};D_j)$。对 $j\ge2$ 整理得
$$
      \frac{A_j-b}{j}\le\frac{A_{j-1}-b}{j-1}+\frac{e}{j-1}.
$$
由 $A_1\le m$ 即得 (2)。

对正整数 $n,r$，有
$$
 H(B-D)-m
 \le (C_n+1+n)c+(a_{n+r}-a_n)+(a_{r+1}-a_r).                       \tag{3}
$$
事实上令 $T=B+S_n-D$。逐次用互信息的链式法则，
$$
\begin{aligned}
 H(B-D)&\le H(T)+I(B-D;S_n)\le H(T)+ne,\\
 H(T)&\le A_n+I(T;D)
        \le A_n+e+H(S_n-D\mid B)-a_n .
\end{aligned}
$$
第一行用到 $I(B-D;S_n)\le I(B;D_1,\ldots,D_n)\le ne$。第二行先给定 $D$，再把 $B$ 附在 $T$ 上。在每个 $B$ 下另取独立的 $r$ 项和 $S'_r$。观察 $S_n+S'_r,D+S'_r$ 能求出 $S_n-D$，给定 $S_n,D$ 后仍有 $S'_r$ 的熵。因此
$$
            H(S_n-D\mid B)\le a_{n+r}+a_{r+1}-a_r.
$$
这给出 (3)。

将 (3) 在下面七对上相加：
$$
              (4,1),(5,1),(5,2),(6,3),(7,2),(9,3),(9,4).
$$
两个增量的总和恰是 $a_{12}+a_{13}-2a_1$。用 (2)，$c$ 的系数为
$$
            \sum_{(n,r)}(C_n+1+n)+C_{12}+C_{13}+2=6611729/27720.
$$
得到 (1)。这一步可以直接按 $a_j$ 的下标消去，没有近似优化。

## 2　给移位清单的形式

给 $q\ge2$ 和固定 $C\ge1$。设 $|\mathcal D|\le Cq$，$|\mathcal B|,|\mathcal C|\le Cq^2$。有 $N$ 个标号，每个标号至少配 $q^\alpha$ 个不同的 $d\in\mathcal D$。每一配对选取 $b\in\mathcal B$，要求
$$
                   b+d\in\mathcal C,\qquad
          b-d\ \text{能确定标号},\qquad \alpha=497/1000 .
$$
同一标号的不同配对允许有不同的差。则
$$
                         N\ll_C q^{2+\alpha}.                       \tag{4}
$$

若 $N>0$，每个标号只取 $\lceil q^\alpha\rceil$ 对，在这些配对上均匀抽取。取 $m=2\log q+\log C,\ l=\log q+\log C$。因 $(B,D)$ 能恢复配对而 $B-D$ 能恢复标号，置 $y=\log N-m$ 后有
$$
   H(B-D)\ge\log N,\qquad c\le (1-\alpha)\log q+\log C-y.
$$
代入 (1) 得 $(7+K)y\le(2+K(1-\alpha))\log q+K\log C$。只需
$$
                 \alpha\ge\frac{2+K}{7+2K}
                             =\frac{6667169}{13417498}<0.497 .
$$
故有 (4)。$\square$

<a id="english"></a>

# An entropy bound for the opposite translation from seven pairs of sums

**Abstract.** We control subtraction from the entropy of a sum, its two inputs, and the joint entropy of the inputs. In the application the larger input and the sum each have $O(q^2)$ values, while the smaller input has $O(q)$ values. A difference may serve as a label even when that label has several different numerical witnesses.

## 1. The inequality

Let $(B,D)$ have finite support in an abelian group. Entropies are in bits. Suppose
$$
 H(B),H(B+D)\le m,\qquad H(D)\le l,\qquad c=m+l-H(B,D).
$$
Then $c\ge0$ and
$$
      7(H(B-D)-m)\le 2(m-l)+Kc,\qquad K=6611729/27720<239.             \tag{1}
$$

We use conditional resampling as in [Note 689](689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#english). Given $B$, let $D_i$ be independent copies of $D$ under its conditional law, also independent of the original $D$ given $B$. Put
$$
 S_j=\sum_{i=1}^jD_i,\quad a_j=H(S_j\mid B),\quad A_j=H(B+S_j),
       \quad C_j=j\max\{1,\sum_{i=1}^{j-1}1/i\}.
$$
We first show
$$
                     a_1\ge l-c,\qquad a_j\le A_j\le m+C_jc.        \tag{2}
$$
The first claim follows by subtracting $H(B)$ from the joint entropy. Conditioning gives the middle inequality. Write $b=H(B)$ and $e=I(B;D)$, so $(m-b)+e\le c$. By exchangeability and conditional subadditivity, with $T=B+S_j$,
$$
 j I(T;D_j)\le jH(D)-H(D_1,\ldots,D_j\mid T)=A_j-b+je .
$$
Indeed the tuple together with $T$ determines $B$. Also $A_j-A_{j-1}=I(T;D_j)-I(B+S_{j-1};D_j)$. Thus for $j\ge2$,
$$
      (A_j-b)/j\le(A_{j-1}-b)/(j-1)+e/(j-1).
$$
Using $A_1\le m$ proves (2).

For positive integers $n,r$ we have
$$
 H(B-D)-m\le(C_n+1+n)c+(a_{n+r}-a_n)+(a_{r+1}-a_r).               \tag{3}
$$
In fact, set $T=B+S_n-D$. Then
$$
\begin{aligned}
 H(B-D)&\le H(T)+I(B-D;S_n)\le H(T)+ne,\\
 H(T)&\le A_n+I(T;D)
       \le A_n+e+H(S_n-D\mid B)-a_n .
\end{aligned}
$$
The first line conditions on $S_n$ and uses $I(B-D;S_n)\le I(B;D_1,\ldots,D_n)\le ne$. The second conditions first on $D$ and adjoins $B$ to $T$ in the information term. At fixed $B$ take an independent sum $S'_r$ with the same law as $S_r$. The pair $S_n+S'_r,D+S'_r$ determines $S_n-D$ and still contains the entropy of $S'_r$ given $S_n,D$. Hence
$$
             H(S_n-D\mid B)\le a_{n+r}+a_{r+1}-a_r .
$$
Now use (2). Summing (3) over
$$
                (4,1),(5,1),(5,2),(6,3),(7,2),(9,3),(9,4)
$$
leaves exactly $a_{12}+a_{13}-2a_1$ from the increments. The coefficient after (2) is $\sum(C_n+1+n)+C_{12}+C_{13}+2=6611729/27720$. This proves (1).

## 2. Lists with several witnesses per label

Suppose $q\ge2$, $C\ge1$, $|\mathcal D|\le Cq$ and $|\mathcal B|,|\mathcal C|\le Cq^2$. Each of $N$ labels is paired with at least $q^\alpha$ distinct $d\in\mathcal D$, with $\alpha=497/1000$. For every pair choose $b\in\mathcal B$ with $b+d\in\mathcal C$, so that $b-d$ determines the label. Different pairs of a single label may have different differences. Then
$$
                             N\ll_C q^{2+\alpha}.                   \tag{4}
$$
For $N>0$ keep $\lceil q^\alpha\rceil$ pairs per label and use their uniform law. Set $m=2\log q+\log C$, $l=\log q+\log C$, and $y=\log N-m$. The pair is determined by $(B,D)$, the label by $B-D$. Thus $H(B-D)\ge\log N$ and $c\le(1-\alpha)\log q+\log C-y$. By (1),
$$
           (7+K)y\le(2+K(1-\alpha))\log q+K\log C .
$$
It suffices that $\alpha\ge(2+K)/(7+2K)=6667169/13417498<0.497$, proving (4). $\square$
