# 1435　整系数线性形式及其商的倍增尺度数，两个首项

2026-12-24 UTC · 手册第 2 问 · [原估计，引理 5](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) · [English proof](#english)

<a id="main"></a>

## 1　结论

固定 $q,H\ge1$ 为整数。任取 $Y\in\mathbb R^q$，令 $A$ 收集所有非零 $|z\cdot Y|$，其中 $z$ 取整数行，逐项绝对值不超过 $H$。正数集的倍增长度是依次至少翻倍的最长序列长度。分别对 $Y$ 取最大值，以二为对数底，有
$$
\begin{aligned}
   \max_Y \operatorname{len}(A)&=q\log(H\sqrt q)+O(q),\\
   \max_Y \operatorname{len}(A/A)&=2q^2\log(H\sqrt q)+O(q^2).
\end{aligned}
$$
常数绝对。分子、分母允许各自换行，共用 $Y$。上界对不同维数、不同系数上限的两表取商也适用。

先按读数增加的次序逐次扩张行空间。每升一维，只需接上一段对数区间。各段**总长**至多 $q\log(3H\sqrt q)$，这是整数行列式给出的整体约束。由此把 1347 引理 5 式 (4) 的三次因子降至二次。对一般整数线性形式，以下构造说明二次因子不能再省。

<a id="construction"></a>

## 2　下界的两个细节

在二进块里把符号行限制在若干位为零的坐标上。一次多固定一位就把读数除以至少二，恰好每行平均能固定约一半的位。若 $H$ 很大，直接把 $q$ 段彼此分开，所有同段相除的范围会重合。改为把主要读数串成一个长序列，在相邻两行之间刻意保留一个非常小的非零余量。$q-1$ 个余量与整条序列分别相除，补足商值首项，对固定 $q$ 及任意大的 $H$ 也成立。

这只确定了读数问题的极值。真实点线表还要求同一组坐标在许多三元组中反复使用，不能把这里的自由构造当作凸集弱网的下界。

<a id="english"></a>

# Doubling sequences of integer linear forms and their quotients

**Abstract.** For a real vector of length $q$, consider the nonzero absolute values of all integer linear forms with coefficients at most $H$ in magnitude. The maximum length of a doubling sequence is $q\log_2(H\sqrt q)+O(q)$. For quotients using the same vector the maximum is $2q^2\log_2(H\sqrt q)+O(q^2)$. The constants are absolute. An orthogonal projection argument bounds the total logarithmic width of a cover. Restricted Walsh rows and a triangular system give matching leading terms, including for fixed dimension and growing coefficient bound.

## 1. A cover by rank increments

All logarithms are binary. Let $q,H$ be positive integers. Put
$$
 A(Y,H)=\{|zY|:z\in\mathbb Z^q,\ \|z\|_\infty\le H,\ zY\ne0\},
 \qquad Y\in\mathbb R^q .
$$
For a finite positive set $S$ write $L(S)$ for the maximum length of a sequence in $S$ in which each term is at least twice the preceding term. Put $L(\varnothing)=0$.

**Lemma 1.** The logarithms of $A(Y,H)$ lie in at most $q$ closed intervals of total length at most $q\log(3H\sqrt q)$. More generally, for a finite list of integer rows of Euclidean norm at most $D\ge1$ and rank $r$, the corresponding bound is $r$ intervals of total length at most $r\log(3D)$.

**Proof.** Scan the rows in order of increasing $|zY|$, retaining zeros in the scan. Add a row $z_i$ to a basis each time the span increases. Write $V_i$ for the span after this step, $d_i$ for the distance of $z_i$ to $V_{i-1}$, and
$$
 a_i=|z_iY|,\qquad b_i=D\|\operatorname{proj}_{V_i}Y\|_2,\qquad b_0=0 .
$$
From this step until the next increase all readings lie in $[a_i,b_i]$. If $b_i>0$, then $c_i=\max(a_i,b_{i-1})>0$ as well. The intervals $[c_i,b_i]$ for these indices still cover all positive readings. Indeed, if $a_i<b_{i-1}$, the portion up to $b_{i-1}$ was already covered, since $a_i$ is no smaller than the preceding starting value $a_{i-1}$. The same assertion follows by induction starting at the first positive reading.

The component of $Y$ in the new unit direction has magnitude at most $(a_i+b_{i-1})/d_i$. As $d_i\le D$,
$$
 b_i\le b_{i-1}+D(a_i+b_{i-1})/d_i\le (3D/d_i)c_i .
$$
The product of the $d_i$ is the volume of the independent integer rows and is at least one by a nonzero integer minor. All factors $3D/d_i$ are at least one, including for the initial zero readings. Summing the logarithms proves the lemma. $\square$

**Corollary 2.** For two such lists of ranks $r,s$ and norm bounds $D,E$, the nonzero absolute quotients have doubling length at most
$$
                      rs(1+\log(3D)+\log(3E)).
$$
The two real vectors may be unrelated. Indeed the difference intervals on the logarithmic axis have total length at most $rs(\log(3D)+\log(3E))$. A unit-separated subset of an interval of length $w$ has at most $1+w$ elements.

**Theorem 3.** With $A=A(Y,H)$ we have, uniformly in $q,H$,
$$
 \begin{aligned}
 \max_Y L(A)&=q\log(H\sqrt q)+O(q),\\
 \max_Y L(A/A)&=2q^2\log(H\sqrt q)+O(q^2).
 \end{aligned}
$$
The upper bounds follow immediately. We give the constructions for the lower bounds. All forms below have integer coefficients, and the same vector works for the two lower estimates.

## 2. Restricted Walsh rows

Divide the $q$ coordinates into blocks of the distinct power-of-two sizes in the binary expansion of $q$. Use a global index $i=0,\ldots,q-1$ in block order and, in a block of size $2^b$, let $a$ denote the local index of $i$, starting at zero. Identify local indices with their sets of one bits. Set $s_i=|a|$, $e_i=(-1)^{s_i}$. Then
$$
            \sum_i s_i=\tfrac12\sum_b b\,2^b
                          =\tfrac12 q\log q+O(q),                    \tag{1}
$$
where the sum runs over the chosen blocks. Indeed $\sum_b 2^b(\log q-b)=O(q)$ by summing a geometric series with a linear weight.

Within each block let $U_i$ be the reading of the signed row with entries $(-1)^{|a\cap c|}$ at the local coordinates $c$, zero elsewhere. Orthogonality allows us to prescribe all $U_i$ freely. Order the bits in $a$ and let $S$ consist of the first $k$ of them. Restrict the row to columns with $c\cap S=\varnothing$, setting all other entries to zero. Its reading is
$$
                    W_{i,k}=2^{-k}\sum_{J\subseteq S}U_{i(J)},       \tag{2}
$$
where $i(J)$ has local index $a\setminus J$. This follows by expanding the indicator of the zero bits. In particular $W_{i,0}=U_i$.

Suppose $U_i$ has sign $e_i$ and its magnitude grows by at least five at each global step. All $W_{i,k}$ have sign $e_i$, since the sum of all previous magnitudes is at most $|U_i|/4$. When one bit is added to $S$, the newly admitted summands in (2) have a largest index obtained by removing just this bit. Its sign is $-e_i$ and its magnitude dominates the rest. Consequently
$$
              |W_{i,k-1}|\ge2|W_{i,k}| \quad(1\le k\le s_i),
        \qquad |W_{i,s_i}|\ge 2^{-s_i}(3/4)|U_i| .                 \tag{3}
$$

## 3. Bounded coefficient range

For $1\le H<8$ choose $U_i=e_i2^{M2^i}$ with integer $M>10(1+\log q)$. The sequences in (3), read backwards, belong to disjoint logarithmic intervals of width at most $1+\log q$ around their respective exponents. Thus $L(A)\ge\sum_i(1+s_i)$.

For each ordered pair of distinct indices $i,j$, increase the numerator along its sequence with the denominator fixed at its largest reading. Then decrease the denominator along its sequence, keeping the numerator at its largest reading. This gives $1+s_i+s_j$ doubling quotients. The integers $2^i-2^j$ are distinct on ordered pairs with $i\ne j$, by the sign and the exponent of two in the absolute difference. The resulting intervals for different pairs have gaps greater than one in logarithmic units. Hence
$$
          L(A/A)\ge q(q-1)+2(q-1)\sum_i s_i .
$$
Together with (1) this suffices for the stated range.

## 4. Arbitrarily large coefficients

Let $H\ge8$ and $l=\lfloor\log((H-1)/2)\rfloor$. Set $U_0=1$. For $1\le i<q$ prescribe
$$
          W_{i,s_i}=e_i\big((H-1)e_{i-1}U_{i-1}+\delta_i\big),
                           \qquad 0<\delta_i<1 .                    \tag{4}
$$
Equation (2) determines $U_i$ from earlier variables with nonzero coefficient $2^{-s_i}$. Inductively $U_i$ has sign $e_i$ and $|U_i|\ge5|U_{i-1}|$. In fact, when solving for $U_i$, the earlier summands in (2) before division by $2^{s_i}$ have total magnitude at most $5|U_{i-1}|/4$, whereas the prescribed magnitude before division is at least $7|U_{i-1}|$.

Concatenate, in increasing order of $i$, the magnitudes
$$
              W_{i,s_i},\ldots,W_{i,0}=U_i,\quad
                              2U_i,4U_i,\ldots,2^l U_i .
$$
Here and below we take the absolute values of the displayed readings. Equations (3) and (4) give doubling within and between the groups. Every coefficient has magnitude at most $H$. The resulting sequence starts at one and has length
$$
                N=\sum_i(1+s_i+l)=q\log(H\sqrt q)+O(q).
$$
Its last term is bounded by $B=(4qH)^{q+2}$ independently of the choices of $\delta_i$, by (2) and (4).

The difference of the two signed readings on the left and right of (4), omitting $\delta_i$, realizes $\delta_i$ in absolute value. The coefficient bound is $1+(H-1)=H$, even for overlapping supports. Take $\delta_i=2^{-Mi}$ with $M>4\log B+4$. Dividing the long sequence by each $\delta_i$ gives $q-1$ further sequences in separate logarithmic intervals. Use the original sequence as well. Their union, in order, is a doubling sequence in $A/A$ starting at one. Its reciprocals in reverse order extend it below one, losing only the repeated one. This gives $L(A/A)\ge2qN-1$ and proves Theorem 3. $\square$

The conclusion concerns unconstrained linear readings. In a point configuration the same coordinates must serve many determinant tests, and the construction here does not assert that they can do so.
