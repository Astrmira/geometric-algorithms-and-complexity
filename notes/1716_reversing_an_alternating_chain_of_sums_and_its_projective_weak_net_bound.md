# 1716　反读交替抽样链，射影弱网的维数幂降至 $416/167$

2026-12-26 UTC · 手册第 2 问 · [七对和的估计](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#main) · [同一外弦](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#main) · [无横距比限制](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) · [核验](../experiments/handbook_20261223/alternating_entropy_chain.py) · [English proof](#english)

<a id="main"></a>

## 1　反向平移的熵不等式

在任意交换群中取有限支撑联合律 $(B,D)$，令 $C=B+D$。设
$$
 H(B),H(C)\le m,\qquad H(D)\le l,\qquad c=m+l-H(B,D).
$$
记 $a=I(B;D),\ b=I(C;D)$。因 $(B,D)$ 与 $(C,D)$ 可互相恢复，$0\le a,b\le c$。

**定理 1。** 对每个正整数 $n$，
$$
\begin{aligned}
 n(H(B-D)-H(B))
  &\le H(C)-H(D)+(n^2+3n+1)a+(n^2+3n)b ,\\
 n(H(B-D)-m)
  &\le m-l+(2n^2+6n+1)c .                                         \tag{1}
\end{aligned}
$$
取 $n=5$ 得 $5(H(B-D)-m)\le m-l+81c$。本篇的关键是，每次取两个数之差时都保留两端的边缘分布。

**证明。** 取 $X_0$ 服从 $B$ 的律。由它开始交替使用 $C\mid B$ 和 $B\mid C$，得到马尔可夫链 $X_0,X_1,\ldots$。每次抽取给定当前项后独立于过去。另给定 $X_0$，独立取 $X_{-1}$ 服从 $C\mid B$。偶位都服从 $B$，奇位都服从 $C$。每条相邻边按偶、奇次序看都服从同一个 $(B,C)$ 联合律，反读一段时的条件转移仍用上述两个核。这也可由相邻联合概率除以对应起点概率，再沿链相乘看出。

置 $Y=X_{-1}-X_0$，$Y_i$ 为第 $i$ 步两端的奇位减偶位，均服从 $D$。记
$$
 S_j=X_j-X_0,\qquad h_j=H(S_j),\qquad e_j=I(X_0;S_j).
$$
有 $h_1=H(D)$，并且
$$
         e_j\le\lceil j/2\rceil a+\lfloor j/2\rfloor b,\qquad
         h_j\le H(X_j)+e_j .                                       \tag{2}
$$
第一式用 $S_j$ 是 $Y_1,\ldots,Y_j$ 的交替和。给定之前所有增量及 $X_0$ 就知道当前点。故链式法则中新一步的互信息至多 $H(D)-H(Y_i\mid X_{i-1})$，依次为 $a,b$。第二式用 $H(S_j\mid X_0)=H(X_j\mid X_0)$。

取 $j=2r\ge2$。令 $A=X_0-Y$，$T=X_j-Y=A+S_j$。因给定 $X_0$ 后 $Y$ 与 $S_j$ 独立，
$$
 \begin{split}
 H(A)&=H(T\mid S_j)+I(A;S_j)\le H(T)+e_j,\\
 H(T)&=H(X_j\mid Y)+I(T;Y)\le H(B)+I(T,X_0;Y),\\
 I(T,X_0;Y)
     &=a+H(S_j-Y\mid X_0)-H(S_j\mid X_0).
 \end{split}                                                       \tag{3}
$$
反读从 $X_{-1}$ 到 $X_j$ 的链，因 $j$ 为偶数，反读起点服从 $B$。于是 $S_j-Y=X_j-X_{-1}$ 与 $-S_{j+1}$ 同分布。由 (2)、(3)，
$$
        H(B-D)-H(B)\le a+2r(a+b)+h_{2r+1}-h_{2r}.                   \tag{4}
$$
加上第 $2r$ 步增量时，熵至多下降 $b$。确实 $S_{2r}=S_{2r-1}-Y_{2r}$，故
$$
 h_{2r}\ge H(S_{2r-1}\mid Y_{2r})
     \ge h_{2r-1}-I(X_{2r-1};Y_{2r})=h_{2r-1}-b ,
$$
这里用了给定 $X_{2r-1}$ 后新一步与过去独立。将 (4) 从 $r=1$ 加至 $n$，差项总和至多 $h_{2n+1}-h_1+nb$。再用 (2) 于 $2n+1$，即得第一式。

为核对从第一式到第二式没有多算一份亏损，设 $u=l-H(D)\ge0$。则 $a,b\le c-u$，$H(C)-H(D)\le m-l+u$。代入即得 (1)。$\square$

## 2　有多种见证的差

取 $q\ge2$，固定 $K\ge1$，设
$$
 |\mathcal B|,|\mathcal C|\le Kq^2,\qquad |\mathcal D|\le Kq,\qquad
 \alpha=\frac{82}{167}.
$$
有 $N$ 个标号，每个标号配至少 $q^\alpha$ 个不同的 $d\in\mathcal D$。每次可各取 $b_0\in\mathcal B$，使 $b_0+d\in\mathcal C$，且 $b_0-d$ 能确定标号。则
$$
                          N\ll_K q^{2+\alpha}=q^{416/167}.           \tag{5}
$$
确实，若 $N>0$，每标号恰取 $\lceil q^\alpha\rceil$ 个配对，均匀抽取配对，记结果为 $(B,D)$。它能确定配对，$B-D$ 能确定标号。取 $m=2\log q+\log K,\ l=\log q+\log K,\ y=\log N-m$，则 $H(B-D)\ge\log N$，且 $c\le(1-\alpha)\log q+\log K-y$。将 (1) 用于 $n=5$，得
$$
                86y\le(82-81\alpha)\log q+81\log K .
$$
恰有 $82-81\alpha=86\alpha$，故 (5) 成立。一般 $n$ 所需门槛为
$$
                  \frac{2n^2+6n+2}{4n^2+13n+2}.
$$
该数减 $82/167$ 的分子通分后为 $2(n-5)(3n-17)$，对正整数非负。

## 3　射影弱网

在 [1715 定理 1、2](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) 中把 $2.497$ 换成 $416/167$。即对任意固定 $\delta>0$，允许总质量至多 $R^{-\delta}$ 的例外点，其他点为 $q$ 维整数向量的同一射影像，整数高度至多 $H$。只要
$$
                   q^{416/167}\log(2qH)\le R^{1/2-\delta},
$$
对全部凸集的弱 $1/R$ 网有大小 $O_\delta(R^{3/2-c_\delta})$，$c_\delta>0$。多项式高度时维数门槛提高到
$$
                        \boxed{q\le R^{167/832-\delta}} .
$$
没有全局横距比条件。相应的临界表必要条件是 $q^{416/167}\log(2qH)\ge m^{1-o(1)}$。在有投影横距比 $P$ 的显式界 [1711 式 (1)](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#main) 中也可作相同替换。

具体地，两篇均取 $t=\lceil q^{82/167}\rceil$。少数组情形仍只多付 $t$，多组情形用 (5) 替代 1710 式 (4)。在 1715 中 $q\le m^{0.41}$ 仍给 $t\le m^{0.21}$，而 $0.41\cdot416/167>1$，较大的 $q$ 已满足必要条件。其余几何与取整误差不变。$\square$

<a id="english"></a>

## Reversing an alternating chain and a projective weak-net bound

Take a finitely supported pair $(B,D)$ in any abelian group and write $C=B+D$. Suppose $H(B),H(C)\le m$ and $H(D)\le l$. Put $c=m+l-H(B,D)$, $a=I(B;D)$ and $b=I(C;D)$. We have $0\le a,b\le c$ by invertibility between $(B,D)$ and $(C,D)$.

**Theorem 1.** For any positive integer $n$,
$$
\begin{aligned}
 n(H(B-D)-H(B))
  &\le H(C)-H(D)+(n^2+3n+1)a+(n^2+3n)b ,\\
 n(H(B-D)-m)
  &\le m-l+(2n^2+6n+1)c .                                         \tag{6}
\end{aligned}
$$
In particular $5(H(B-D)-m)\le m-l+81c$.

**Proof.** Start $X_0$ with the law of $B$ and use the alternating Markov kernels $C\mid B$ and $B\mid C$ for $X_1,X_2,\ldots$. Given $X_0$ independently draw $X_{-1}$ using $C\mid B$. Every even vertex has law $B$, every odd one has law $C$. Adjacent pairs in even-odd order have the same law $(B,C)$. Reading any segment backwards uses the same two kernels, by writing each transition probability as a joint probability divided by a starting marginal.

Set $Y=X_{-1}-X_0$. Write $Y_i$ for the odd value minus the even value on the $i$-th forward step. All these increments have law $D$. Put $S_j=X_j-X_0$, $h_j=H(S_j)$ and $e_j=I(X_0;S_j)$. Then $h_1=H(D)$ and
$$
      e_j\le\lceil j/2\rceil a+\lfloor j/2\rfloor b,\qquad
      h_j\le H(X_j)+e_j .                                           \tag{7}
$$
Indeed $S_j$ is the alternating sum of $Y_1,\ldots,Y_j$. Given the previous increments and $X_0$ we know the current vertex. By the chain rule each contribution to the information is at most $H(D)-H(Y_i\mid X_{i-1})$, alternately $a,b$. The other bound follows from $H(S_j\mid X_0)=H(X_j\mid X_0)$.

For $j=2r\ge2$ write $A=X_0-Y$ and $T=X_j-Y=A+S_j$. By independence of $Y$ and $S_j$ given $X_0$,
$$
 \begin{split}
 H(A)&=H(T\mid S_j)+I(A;S_j)\le H(T)+e_j,\\
 H(T)&=H(X_j\mid Y)+I(T;Y)\le H(B)+I(T,X_0;Y),\\
 I(T,X_0;Y)
     &=a+H(S_j-Y\mid X_0)-H(S_j\mid X_0).
 \end{split}
$$
Read the chain from $X_{-1}$ to $X_j$ backwards. The new initial law is $B$ since $j$ is even. Thus $S_j-Y=X_j-X_{-1}$ has the law of $-S_{j+1}$. Using (7) gives
$$
         H(B-D)-H(B)\le a+2r(a+b)+h_{2r+1}-h_{2r}.
$$
At the even step, $S_{2r}=S_{2r-1}-Y_{2r}$, so
$$
 h_{2r}\ge H(S_{2r-1}\mid Y_{2r})
     \ge h_{2r-1}-I(X_{2r-1};Y_{2r})=h_{2r-1}-b
$$
by the Markov property. Summing from $r=1$ to $n$ bounds the sum of the entropy differences by $h_{2n+1}-h_1+nb$. Apply (7) at $2n+1$ to obtain the first inequality. Finally $u=l-H(D)\ge0$ gives $a,b\le c-u$ while $H(C)-H(D)\le m-l+u$. This proves the second. $\square$

**Differences with many witnesses.** Fix $K\ge1$ and let $q\ge2$. Suppose $|\mathcal B|,|\mathcal C|\le Kq^2$, $|\mathcal D|\le Kq$ and $\alpha=82/167$. For each of $N$ labels suppose there are at least $q^\alpha$ different $d\in\mathcal D$, each with a witness $b_0\in\mathcal B$ such that $b_0+d\in\mathcal C$ and $b_0-d$ determines the label. Then
$$
                         N\ll_K q^{2+\alpha}=q^{416/167}.            \tag{8}
$$
If $N>0$ retain exactly $\lceil q^\alpha\rceil$ pairs per label, sampling uniformly to obtain $(B,D)$. The pair determines the sampled choice and $B-D$ determines the label. With $m=2\log q+\log K$, $l=\log q+\log K$, $y=\log N-m$ we have $H(B-D)\ge\log N$ and $c\le(1-\alpha)\log q+\log K-y$. Apply (6) with $n=5$ to get $86y\le(82-81\alpha)\log q+81\log K$. Since $82-81\alpha=86\alpha$, this proves (8). For general $n$ the threshold is $(2n^2+6n+2)/(4n^2+13n+2)$. After subtracting $82/167$ its numerator over the common denominator is $2(n-5)(3n-17)$, nonnegative for positive integers.

**Projective weak nets.** Replace $2.497$ by $416/167$ in both theorems of [1715](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#english). For fixed $\delta>0$ allow exceptional mass at most $R^{-\delta}$ in a finitely supported planar probability. Suppose all other points are a common projective image of $q$-dimensional integer vectors of height at most $H$. If
$$
                       q^{416/167}\log(2qH)\le R^{1/2-\delta},
$$
there is a weak $1/R$-net for all convex sets of size $O_\delta(R^{3/2-c_\delta})$ for some $c_\delta>0$. At polynomial height the dimension threshold is now $q\le R^{167/832-\delta}$ without a global horizontal gap ratio assumption. The critical table requires $q^{416/167}\log(2qH)\ge m^{1-o(1)}$. The same substitution works in the explicit estimate with a horizontal gap ratio in [1711](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#english).

Indeed take $t=\lceil q^{82/167}\rceil$ in both proofs. The few-class case still costs an extra factor $t$ and the many-class case now uses (8) in place of 1710, equation (4). In 1715 the range $q\le m^{0.41}$ still gives $t\le m^{0.21}$, while $0.41\cdot416/167>1$ handles larger $q$. All geometric and rounding estimates remain valid. $\square$
