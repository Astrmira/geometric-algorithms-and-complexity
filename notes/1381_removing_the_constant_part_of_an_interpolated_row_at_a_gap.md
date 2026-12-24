# 1381　在两侧各移一次展开中心，使每个剩余尺度都严格变化

2026-12-24 UTC · 手册第 2 问 · [同一份锚点与乘积界](1380_two_separated_gaps_and_a_product_bound_for_the_interpolation_errors.md#main) · [English proof](#english)

<a id="main"></a>

## 1　半边基底

用 1380 的全部记号。写
$$
     G(x)=g(x)-\sum_j\lambda_j(x)\alpha_j,\qquad
     T(x)=h(x)-\sum_j\lambda_j(x)\gamma_j .
$$
已知 $G(v)=g(v)(1+O_m(1/H))$，$T(w)=h(w)(1+O_m(1/H))$。另一方向可能有很大的误差。先证明如何辨识误差的尺度。下文允许删掉只依赖维数的固定组数。每份比较都是逐标号的。

以第一批工作组为例。在 $u_0,\ldots,u_L$ 上用左边 $a_0,\ldots,a_L$ 插值，其基函数为 $\ell_j$。对于 $r\ge U$ 置
$$
                       V_r=u_r-\sum_{j\le L}\ell_j u_r(a_j).
$$
这些函数在左边全部锚点为零，右边坐标的系数矩阵是单位矩阵。故每个在左边锚点全为零的线性形式唯一写成 $\sum_{r\ge U}b_r V_r$。对每个第一批标号，
$$
                       V_r(v)=u_r(v)(1+O_m(1/H)).                    \tag{1}
$$
事实上左侧方阵的克拉默估计给出 $|\ell_j(v)|\le 2 u_L(v)/u_L(a_j)$，而 $u_r/u_L$ 跨组至少增加 $H$ 倍。第二批设
$$
             W_r=u_r-\sum_{j>K}\ell'_j u_r(a_j)\quad(r\le K)
$$
用右边 $a_{K+1},\ldots,a_{m-1}$ 和 $u_{K+1},\ldots,u_{m-1}$ 作插值。则 $W_r(w)=u_r(w)(1+O_m(1/H))$。

取
$$
          \sum_{j\ge U}\lambda_j\gamma_j=\sum_{r\ge U} b_r V_r,\qquad
          \sum_{j\le K}\lambda_j\alpha_j=\sum_{r\le K} c_r W_r .      \tag{2}
$$
由 1380 的单侧估计，
$$
 \begin{split}
       T(v)&=h(v)(1+O_m(1/H))-\sum_{r\ge U} b_r V_r(v),\\
       G(w)&=g(w)(1+O_m(1/H))-\sum_{r\le K} c_r W_r(w).
 \end{split}                                                       \tag{3}
$$
对于两份展开中的任意两个非零项，按全维行序排列，它们绝对值之比在组间至少增加 $H/4$ 倍。删去比值在 $[H^{-1/4},H^{1/4}]$ 内的组，每对至多一组。余下每个值由一项决定，相对误差 $O_m(H^{-1/4})$。取主项指标相同的组后，每一批都还可保留任意长的预定常数段或子序列。

<a id="shift"></a>

## 2　只用一个常数移掉不变的主项

对 $i=L,U$，需要分析
$$
         Y_i(x)=\frac{y(x)-\sum_{j\ne i}\lambda_j(x)\zeta_j}{\lambda_i(x)}
            =\zeta_i+\frac{pG(x)+qT(x)}{\lambda_i(x)} .              \tag{4}
$$
式 (4) 左边只用其余 $m-1$ 个未知曲线点。右边是证明中选不同展开中心的自由。

第一批，令 $\kappa_L=0$。把 $\lambda_U$ 展为 $\sum_{r\ge U} d_r V_r$，取 $\kappa_U=b_U/d_U$。第二批，对 $i=L,U$ 把 $\lambda_i$ 展为 $\sum_{r\le K}e_{ir}W_r$，取 $\rho_i=c_K/e_{iK}$。分母均非零，且
$$
    |\kappa_i\lambda_i(v)|=O_m(E(v)),\qquad
    |\rho_i\lambda_i(w)|=O_m(D(w)).                                  \tag{5}
$$
验证如下。对 $j\ge U$，$\lambda_j$ 的 $V_U$ 系数就是其 $u_U$ 系数，乘 $u_U(v)$ 得 $\lambda_j(v)(1+O_m(1/H))$。在替换列的行列式中，仅保留该列使用 $U$ 行的项就保留了排序后的对角乘积，而丢掉的每项至多为其 $1/H$。同理 $j\le K$ 时 $W_K$ 系数乘 $u_K(w)$ 得 $\lambda_j(w)(1+O_m(1/H))$。两式代入 (2) 即得 (5)，只用了绝对值和，允许系数间相消。

现在两批分别在中心
$$
        \zeta_i-q\kappa_i,\qquad \zeta_i-p\rho_i
$$
展开多项式 $C_i$。相对于 $p,q$ 的两个自变量分别为
$$
 \begin{array}{ll}
 X_A=G(v)/\lambda_i(v), & Y_A=T(v)/\lambda_i(v)+\kappa_i,\\
 X_B=G(w)/\lambda_i(w)+\rho_i, &Y_B=T(w)/\lambda_i(w).
 \end{array}                                                       \tag{6}
$$
消去 $b_U$ 或 $c_K$ 后再用 (3) 的逐项分离证明。删去固定组数并统一主项，得到下表，每项均允许乘一个非零的组间常数并带 $O_m(H^{-1/4})$ 相对误差。表中 $u_j$ 为已知读数，分母上的下标表示相应的可见行。

| 批、锚点 | $\lvert X\rvert$ | $\lvert Y\rvert$ | 随组序的方向 |
|---|---|---|---|
| 第一批 $i=L$ | $g/u_L$ | $h/u_L$ 或 $u_j/u_L,\ j>L$ | 两者及 $\lvert Y/X\rvert$ 均增 |
| 第一批 $i=U$ | $g/u_U$ | $h/u_U$ 或 $u_j/u_U,\ j>U$ | 前降后增 |
| 第二批 $i=L,U$ | $g/u_K$ 或 $u_j/u_K,\ j<K$ | $h/u_K$ | 前降后增 |

每个所说的增长或下降均至少按 $H/5$ 倍。若 $T(v)$ 在 (3) 中由真 $h$ 决定，第一批 $i=U$ 即使**不移中心**也有前降后增的真行读数。此时可另用 $\kappa_U=0$，使中心是多项式的确切零点。以上展开和删组只用于证明，实际测试永远是 (4) 上的已知多项式及其物理偏导。

<a id="english"></a>

## English proof

Use (1) of 1380 and the two working batches there. Write $G=g-\sum_j\lambda_j\alpha_j$ and $T=h-\sum_j\lambda_j\gamma_j$. Then $G(v)=g(v)(1+O_m(1/H))$ and $T(w)=h(w)(1+O_m(1/H))$ for labels in the respective gaps.

In the first gap interpolate the rows $u_r$, $r\ge U$, at the left anchors in the span of $u_0,\ldots,u_L$. The errors $V_r$ form a basis for the linear forms vanishing at the left anchors and have identity coefficients in the right coordinates. They satisfy (1) since the left interpolation coefficients have magnitude at most $2u_L(v)/u_L(a_j)$ and $u_r/u_L$ grows by at least $H$. In the second gap reverse this construction with the right anchors, obtaining $W_r$ for $r\le K$. Expand as in (2). The omitted left terms in the first gap and right terms in the second have size at most $O_m(h(v)/H)$ and $O_m(g(w)/H)$ by one-sided Cramer comparison. This gives (3). Among the nonzero contributions, each ordered ratio of absolute values grows by factors at least $H/4$. For each pair discard at most one group where the ratio comes within a factor $H^{1/4}$ of one. Each sum is then its largest term with relative error $O_m(H^{-1/4})$.

Consider the two omitted polynomials at (4), for $i=L,U$. For $j\ge U$ the coefficient of $V_U$ in $\lambda_j$ equals its $u_U$ coefficient. Multiplying by $u_U(v)$ gives $\lambda_j(v)(1+O_m(1/H))$. Indeed keeping only the terms of the replacement determinant using row $U$ at the inserted column preserves the sorted diagonal product and drops only terms smaller by at least a factor $H$. Likewise for $j\le K$ the coefficient of $W_K$ times $u_K(w)$ gives $\lambda_j(w)(1+O_m(1/H))$.

Set $\kappa_L=0$ and choose $\kappa_U$ so that $T+\kappa_U\lambda_U$ has the $V_U$ term in (3) removed. For $i=L,U$ choose $\rho_i$ to remove the $W_K$ term from $G+\rho_i\lambda_i$. The coefficient estimates and (2) give (5) even in the presence of cancellations. Expanding at $\zeta_i-q\kappa_i$ in the first batch and $\zeta_i-p\rho_i$ in the second gives (6).

Apply the same dominant term argument to the modified sums. In the first batch $|X_A|$ is proportional up to small relative error to $g/u_L$ or $g/u_U$ respectively. The other magnitude is proportional to $h$ or a visible row divided by the same denominator. Its numerator follows $L$ for $i=L$ and strictly follows $U$ for $i=U$. In the second batch $|Y_B|$ is proportional to $h/u_K$, and $|X_B|$ is proportional to $g/u_K$ or $u_j/u_K$ with $j<K$. After the indicated deletions and finite choices of dominant terms, all ratios of interest grow or decrease by at least $H/5$. If $T(v)$ is already dominated by the true row $h$, we may also use the unshifted center $\zeta_U$ in the first batch, with $|X_A|$ decreasing and $|Y_A|$ increasing. No chosen center enters the actual polynomial tests. $\square$
