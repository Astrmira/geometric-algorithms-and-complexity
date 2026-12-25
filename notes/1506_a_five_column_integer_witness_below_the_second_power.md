# 1506　十一行五列的整数证书把平移表的临界比值压到二以下

2026-12-25 UTC · 手册第 2 问 · [熵判据](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) · [有理区间核验](../experiments/handbook_20261223/position_entropy.py) · [English proof](#english)

<a id="main"></a>
## 1　五个平移值

**结论。** 在 1505 的有限表模型中，对于
$$
                 \beta=\frac{7869}{4000}=1.96725,
                 \qquad S M^\beta>K^4
$$
有解。这里 $\beta$ 是将来分母中二重对数的幂，不是弱网主参数的幂。

令 $J$ 为行号，$U$ 为列号。负行和零行的频数如下，正行按 $n_{j,u}=n_{-j,-u}$ 补齐。总和为 $100002$。

$$
\begin{array}{r|rrrrr}
      &-2&-1&0&1&2\\ \hline
 -5&1&4&0&0&0\\
 -4&15&124&16&0&0\\
 -3&54&1249&446&2&0\\
 -2&65&4185&4173&59&0\\
 -1&28&5764&16415&738&0\\
  0&4&3347&26624&3347&4
\end{array}                                                        \tag{1}
$$
把每格除以总和。取
$$
            X_i=\left\lfloor\frac{J+i-1}{3}\right\rfloor,\qquad i=1,2,3 .
$$
三数之和为 $J$，负行也成立。这个分法让每个分量与同一平移 $U$ 相关。固定每个行号的出现次数后，列号的排列仍能提供许多不同的可用时刻。

## 2　熵的有理区间

下表中的值是向下取整，$D_0$ 为独立公平比特。每行的右端加一即可作严格上界。

$$
\begin{array}{c|r}
 X &\lfloor 10^9 X\rfloor \\ \hline
 H(J)&2341433974\\
 p=H(U)&1235789541\\
 h=H(U\mid J)&1003024299\\
 E=\sum_i H(X_i)&3062587978\\
 Y=\sum_i H(X_i-U)&3674410978\\
 Q=\sum_i H(2X_i+D_0-U)&6160673710\\
 v_0=(2p-Y+E)/3&619918694\\
 L=h+v_0&1622942994\\
 E-H(J)+2p&3192733086
\end{array}                                                        \tag{2}
$$
为复核边缘表，将每格复制为带两个比特取值的两份，各用原频数，以 $200004$ 为总数。$2X_1+D_0-U$ 和 $2X_2+D_0-U$ 的正频数按取值递增为
$$
 \begin{gathered}
 (16,943,22074,45641,71923,52950,5987,468,2),\\
 (65,4733,20075,75129,75129,20075,4733,65).
 \end{gathered}
$$
第三列是第一列倒序。各边缘熵按总数 $n$ 和非零频数 $m$ 用 $\log_2 n-\sum_m(m/n)\log_2 m$ 计算，条件熵用联合熵减行熵。

以下给出 (2) 的舍入办法。将每个正整数写作 $2^k x$，$1\le x<2$。在 $1\le x\le 2$ 上取 $y=(x-1)/(x+1)$，则
$$
     0\le\ln x-2\sum_{j=0}^{15}\frac{y^{2j+1}}{2j+1}
             \le\frac{2y^{33}}{33(1-y^2)}.                          \tag{3}
$$
这是正项级数和几何尾界。用同式的 $x=2$ 区间作分母，把每个二进对数向外取到 $10^{-12}$，再以有理系数做加减，得到 (2)。可执行核验只用整数与分数。

## 3　严格余量

直接有 $p,v_0>0$，$Q<3+Y$ 还有超过 $0.51$ 比特余量。最后
$$
     \frac{E-H(J)+2p}{L}
      <\frac{3192733087}{1622942994}<\frac{7869}{4000}.
$$
由 1505 的定理即证。这里的严格不等号允许在有限次直积后再支付对数损失。不声称该频数表最优。

<a id="english"></a>
# An eleven-row integer witness for a translation exponent below two

## 1. Five choices of translation

**Claim.** For $\beta=7869/4000=1.96725$, a finite table as in Note 1505 exists with $S M^\beta>K^4$. In the geometric application $\beta$ is an exponent on an iterated logarithm.

Use row $J$ and column $U$ with the following counts, completing the positive rows by $n_{j,u}=n_{-j,-u}$. The sum is $100002$.

$$
\begin{array}{r|rrrrr}
      &-2&-1&0&1&2\\ \hline
 -5&1&4&0&0&0\\
 -4&15&124&16&0&0\\
 -3&54&1249&446&2&0\\
 -2&65&4185&4173&59&0\\
 -1&28&5764&16415&738&0\\
  0&4&3347&26624&3347&4
\end{array}                                                        \tag{1}
$$
Divide the entries by their sum. The three functions
$$
             X_i=\left\lfloor\frac{J+i-1}{3}\right\rfloor,\qquad i=1,2,3
$$
sum to $J$ on every row. All three can be correlated with the same translation, while there are still many choices of column words for a fixed row word.

## 2. Rational verification

Use an independent fair bit $D_0$. All entropies are in bits. The table gives lower endpoints, with the next integer a strict upper endpoint in each row.

$$
\begin{array}{c|r}
 X &\lfloor 10^9 X\rfloor \\ \hline
 H(J)&2341433974\\
 p=H(U)&1235789541\\
 h=H(U\mid J)&1003024299\\
 E=\sum_i H(X_i)&3062587978\\
 Y=\sum_i H(X_i-U)&3674410978\\
 Q=\sum_i H(2X_i+D_0-U)&6160673710\\
 v_0=(2p-Y+E)/3&619918694\\
 L=h+v_0&1622942994\\
 E-H(J)+2p&3192733086
\end{array}                                                        \tag{2}
$$
For an intermediate check, copy every cell once for each bit with its original count, giving a total of $200004$. The positive frequencies of $2X_1+D_0-U$ and $2X_2+D_0-U$ in increasing order of value are
$$
 \begin{gathered}
 (16,943,22074,45641,71923,52950,5987,468,2),\\
 (65,4733,20075,75129,75129,20075,4733,65).
 \end{gathered}
$$
The third list reverses the first. For total $n$ and positive cell counts $m$ use $\log_2 n-\sum_m(m/n)\log_2 m$, obtaining the conditional entropy by subtraction.

To reproduce the rounding in (2), write every positive integer as $2^k x$ with $1\le x<2$. On $1\le x\le2$ set $y=(x-1)/(x+1)$. The logarithmic series and its geometric tail give
$$
     0\le\ln x-2\sum_{j=0}^{15}\frac{y^{2j+1}}{2j+1}
           \le\frac{2y^{33}}{33(1-y^2)}.                            \tag{3}
$$
Use the same estimate at $x=2$ for the denominator. Round each binary logarithm outwards to multiples of $10^{-12}$ before taking the rational linear combinations in (2).

## 3. The strict inequality

We have $p,v_0>0$, and $Q<3+Y$ with more than $0.51$ bits to spare. Finally,
$$
     \frac{E-H(J)+2p}{L}
        <\frac{3192733087}{1622942994}<\frac{7869}{4000}.
$$
The theorem of Note 1505 gives the claim. The strict margin allows logarithmic overheads in the geometric realization. No optimality of the counts is assumed.
