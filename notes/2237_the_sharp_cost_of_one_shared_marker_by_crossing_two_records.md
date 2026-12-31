# 2237　单个共同标记的最优费用，无须预先指定哪一列特殊

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) · [1789](1789_six_cross_pairs_and_a_sharp_mixed_moment_for_a_known_translated_negative_slot.md) · [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md) · [有限核验](../experiments/handbook_20261223/two_splices_and_the_cost_of_a_shared_marker.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

用 [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s1) 的记号，暂把整串当成一个标记。在交换群中有 $S$ 条记录 $R=(U,Y_1,Y_2,Y_3)$，令
$$
 X_i=U+Y_i,\qquad F=2U+Y_1+Y_2+Y_3.
$$
要求 $F$ 能恢复记录。用 $N,A_i,C_i$ 分别数 $U,X_i,Y_i$ 的不同取值。取 $0<r<1/2$，$\lambda=1-r$，$a=1-2r$，用自然对数，令
$$
 \mathcal E=-r\ln r-\lambda\ln\lambda,\qquad
 \mathcal D=\ln\frac{N^a\prod_i A_i^r C_i^\lambda}{S}.
$$
则有
$$
                  \boxed{\mathcal D\ge\mathcal E-O_r(N^{-1/3}).}    \tag{1}
$$
常数项可达。没有给定特殊列，也没有要求哪一列能单独读出标记。若层数大于一，直接把整串当成一层只能收一次费。

<a id="s2"></a>

## 2　任选一列都有一个等式

给记录任意概率。记 $h=H(U)$，$s=H(R)$，$x=\sum_i H(X_i)$，$y=\sum_i H(Y_i)$，令
$$
 D=ah+rx+\lambda y-s,\qquad D_0=h+y-s.
$$
指定 $i$，剩余两列为 $j,k$。写 $T_i=(Y_j,Y_k)$，$Q_i=(U,T_i)$，$Z_i=U+Y_j+Y_k$，下标 $-i$ 表示在和中略去第 $i$ 项。则
$$
 \begin{aligned}
 D_{0,-i}&=h+y_{-i}-H(Q_i),\\
 D_{1,-i}&=x_{-i}+y_{-i}-H(Z_i)-H(Q_i),\\
 D&=rI(X_i;Z_i)+\lambda I(Y_i;Q_i)+aD_{0,-i}+rD_{1,-i}.             \tag{2}
 \end{aligned}
$$
末式用到 $(X_i,Z_i)$ 确定 $F$，$(Y_i,Q_i)$ 确定 $R$。四项都非负。特别地，$L=(X_j,Y_k)$ 和 $M=(X_k,Y_j)$ 都知道 $Z_i$，合起来知道 $Q_i$，所以
$$
 D_{1,-i}=I(X_j;Y_k)+I(X_k;Y_j)+I(L;M\mid Z_i).
$$
又有 $D_0=D_{0,-i}+I(Y_i;Q_i)$，故 $D\ge aD_0$。均匀抽取记录时，加上各个支持数的对数与相应熵的加权差，得
$$
 \mathcal D\ge D,\qquad
 \mathcal D\ge a\mathcal D_0,\qquad
 \mathcal D_0=\ln(NC/S),\quad C=C_1C_2C_3 .                         \tag{3}
$$

<a id="s3"></a>

## 3　用两条记录拼接

独立均匀抽取 $R,R'$。测试两个事件
$$
 E_i=\{(X_i,Z_i')\text{ 在该对读数的支持中}\},\qquad
 L_i=\{(Y_i,Q_i')\text{ 在该对读数的支持中}\}.
$$
令其概率为 $p_i,q_i$。比较联合律与乘积律，前者集中于自身支持，后者给该支持的质量分别为 $p_i,q_i$。由 (2)，
$$
          D\ge-r\ln p_i-\lambda\ln q_i
                  \ge\mathcal E-\ln(p_i+q_i).                     \tag{4}
$$

**两个事件同时成立时，少记一个平移。** 此时 $V=U'+Y_i$ 是合法的第 $i$ 列原位，因为 $L_i$ 成立。只记
$$
                  (U,T_i,V,T_i',Y_i').
$$
这些数给出
$$
             V+U+Y_j'+Y_k'=X_i+Z_i'.
$$
因 $E_i$ 成立，右边是某条记录的外推码。恢复它即可读得 $X_i$，从而知道 $Y_i=X_i-U$ 和 $U'=V-Y_i$。故上述存法单射。计数给出
$$
 p_i+q_i-1\le\Pr(E_i\cap L_i)
        \le\frac{N A_i C_i(C_j C_k)^2}{S^2}
        =e^{2\mathcal D_0}\frac{A_i}{NC_i}.                        \tag{5}
$$
只须考虑 $\mathcal D\le\mathcal E$。由 (3) 及
$$
 \prod_i\frac{A_i}{NC_i}
           =N^{-1}\exp((\mathcal D-\mathcal D_0)/r)
$$
可选一列使 (5) 右端至多 $N^{-1/3}\exp(2\mathcal E/a+\mathcal E/(3r))$。代入 (4) 得 (1)。

<a id="s4"></a>

## 4　达到主项

取 $U=e_j$ 为 $\mathbb Z^N$ 的单位向量，$X_1=\mathbf1_A$，$|A|=k$，$j\in A$，$Y_2=Y_3=0$，取全体这样的记录。$F=\mathbf1_A+e_j$ 区分记录。这里 $S=kA_1=(N-k+1)C_1$，故
$$
 \mathcal D=r\ln(N/k)+\lambda\ln(N/(N-k+1)).
$$
令 $k$ 是 $r(N+1)$ 的最近整数，对充分大的 $N$ 得
$\mathcal D=\mathcal E-\ln(1+1/N)+O_r(N^{-2})$。因此 (1) 的常数项不能再增加。这是 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) 的截层例子。
