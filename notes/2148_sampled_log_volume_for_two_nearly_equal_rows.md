# 2148　两点的旧读数只有近似相等时，抽样后的行列式差

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2142](2142_a_sampled_rank_gain_for_separated_pairs.md) · [有限核验](../experiments/handbook_20261223/sampled_log_volume_and_direction_recovery.py)

<a id="main"></a>

[2142](2142_a_sampled_rank_gain_for_separated_pairs.md) 的配对计数用了精确的线性张成。这里把插值误差直接留在矩阵里。新读数的差可以非常小，下面对差的倒数只付一个对数。

<a id="s1"></a>

## 1　抽到同一标号也保留

用实矩阵，$N$ 个标号各占一行。给多重集 $S$，令 $V_S$ 按重数取行。记
$$
 \begin{split}
 R_V(S)&=\ln\det(I+V_S^\top V_S),\qquad C_V(S)=(I+V_S^\top V_S)^{-1},\\
 l_V(p,S)&=R_V(S+p)-R_V(S)=\ln(1+V_p C_V(S)V_p^\top).
 \end{split}
$$
第二个等式是秩一行列式公式。$l$ 随 $S$ 增大而不增。给 $V$ 添列则 $l$ 不减，这可从
$$
 V_p C_V(S)V_p^\top
       =\min_b\{\|V_p-bV_S\|_2^2+\|b\|_2^2\}
$$
看出。若 $p$ 已经在 $S$ 中，右端至多为一。

每个标号独立抽取 $\operatorname{Poisson}(t)$ 次，记多重集为 $S_t$。置
$$
 F_{V,M}(t)=\sum_{p\in M}\mathbb E\, l_V(p,S_t),\qquad
                       G_V(t)=\mathbb E R_V(S_t).
$$
对泊松概率求导有 $G'_V(t)=F_{V,[N]}(t)$。在任意有界时间段，$R_V$ 至多随总抽取次数线性增长，逐项求导可用绝对收敛。若只抽 $M$ 内的标号，期望行列式对数的导数不低于 $F_{V,M}(t)$。由单调性，
$$
                 \mathbb E R_V(S_t\cap M)\ge t F_{V,M}(t).         \tag{1}
$$

<a id="s2"></a>

## 2　从同一份样本付一笔公共费用

设 $Y=(W,Z)$，$X$ 的列是 $W$ 的一部分，$Z$ 与 $X$ 等宽。有一个不交匹配，端点集为 $M$，以 $\bar p$ 表示 $p$ 的搭档。对每个端点假设
$$
       \|W_p-W_{\bar p}\|_2\le1,\qquad
       \|Z_p-Z_{\bar p}-c_p X_p\|_2\le1,\qquad |c_p|\ge\rho,
                      \quad 0<\rho\le1 .                            \tag{2}
$$
置 $g=G_Y-G_W$。则对每个 $t>0$，
$$
 F_{X,M}(t/2)-F_{W,M}(t)
         \le 2g'(t)+2g(t)/t+|M|\ln(64/\rho^2).                      \tag{3}
$$

**证明。** 固定 $S$，下略样本参数。令 $B$ 是 $C_Y$ 取 $Z$ 那部分的主块。由分块求逆，
$$
 B=(I+Z_S^\top(I+W_SW_S^\top)^{-1} Z_S)^{-1},\qquad
           -\ln\det B=R_Y(S)-R_W(S).
$$
由 $0\prec B\preceq I$，对任意多重集 $A$ 有
$$
 \begin{aligned}
 R_X(A)
 &\le\ln\det(B^{-1}+X_A^\top X_A)\\
 &\le R_Y(S)-R_W(S)+\sum_{p\in A}\ln(1+X_p B X_p^\top).
                                                                    \tag{4}
 \end{aligned}
$$
末步提出 $B^{-1}$，将余行列式改取行 Gram 矩阵，用 Hadamard 界。公共费用只付一次。

在 $C_Y$ 给的范数中，由三角不等式和 $C_Y\preceq I$，
$$
 |c_p|\sqrt{X_p B X_p^\top}
            \le e^{l_Y(p)/2}+e^{l_Y(\bar p)/2}+2 .
$$
又 $\exp(l_W(\bar p)/2)\le\exp(l_W(p)/2)+1$。写 $\Delta_p=l_Y(p)-l_W(p)\ge0$，第一式右端至多
$5\exp((l_W(p)+\Delta_p+\Delta_{\bar p})/2)$。因而 (4) 最后每一项至多
$$
             l_W(p)+\Delta_p+\Delta_{\bar p}+\ln(64/\rho^2).
$$
取 $S=S_t$，独立取 $A=S'_{t/2}\cap M$。由 (1) 及
$\sum_p\mathbb E\Delta_p=g'(t)$，在 (4) 中取期望并除以 $t/2$，得到 (3)。证毕。

<a id="s3"></a>

## 3　相同标号可以在不同轮用不同的读数

把每个标号扩成若干份。老矩阵、添列以后的矩阵分别为 $W_*,Y_*=(W_*,Z_*)$。每个标号在这一轮只取其中一份，得 $W,Y$。同一个多重集 $S$，在扩充矩阵里把抽中的标号的全部副本按相应重数取来，记作 $S_*$。则
$$
       R_Y(S)-R_W(S)\le R_{Y_*}(S_*)-R_{W_*}(S_*).                 \tag{5}
$$
因为每补入一行，左边的差增加 $l_Y-l_W\ge0$。更一般地，若用列方向的正交投影去掉部分新列，差也只会减小。故只用与 $X$ 等宽的新列证明某一步的下界以后，在算该步的总费用时可以添回所有高次新列。
