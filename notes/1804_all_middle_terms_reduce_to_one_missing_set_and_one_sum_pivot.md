# 1804　保留负项的共同噪声，任意多个中间项只剩一次主元比较

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [次模排序](1803_a_submodular_cut_bound_for_gaussian_arrays_with_arbitrary_message_overlap.md#main) · [高斯消元](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) · [主元界](1805_two_probability_triangles_certify_the_scalar_pivot_bound.md#main) · [应用](1806_no_covariance_restriction_for_scalar_gaussian_arrays_with_overlapping_messages.md#main) · [English proof](#english)

<a id="main"></a>

取 $1.94007\le\beta\le1.94008$。沿用 [1803](1803_a_submodular_cut_bound_for_gaussian_arrays_with_arbitrary_message_overlap.md#main) 的十项熵、权、任意单调次模费用 $\varphi$ 与目标 $\widehat{\mathcal J}$。以下不作中间协方差限制。七个单槽读数为 $X_i,X_i-U,U$，$F=X_1+X_2+X_3$，各槽可以是向量。所有对数为自然对数。

## 1　把保留下来的中间项合并

按 1803 第 1 节固定八个负项各自的最小集合 $S_P$，按 $C_j$ 递增重排独立分量。取
$$
 L=\{j:C_j<\beta\},\quad M=\{j:\beta\le C_j<\beta+k,\ j\notin S_X\},\quad
 T_j=\{i\in[7]:j\notin S_i\}\quad(j\in M).
$$
每个 $T_j$ 属于七个可能集合，即两个原位、一个移后、平移本身。记 $Y=G+\sum_{j\in L}Z_j$，其余信号仍独立于 $Y$。有
$$
 \begin{split}
 \widehat{\mathcal J}\le\ &\mathcal J_\beta(Y)
        +r\,[h_F(L\cup M)-h_F(L)]\\
                 &-\sum_{i=1}^7 w_i
                         [h_i(L\cup(M\cap S_i))-h_i(L)].             \tag{1}
 \end{split}
$$
此式在各熵有限的独立相加模型就成立。

**证明。** 保留 1803 式 (4) 的费用抵消、正项链和负项 $X$ 的链。对其余每个负项改用
$$
 h_i(S_i)\ge h_i(\varnothing)+
      \sum_{j\in L\cap S_i}\Delta_{i,j}
        +h_i(L\cup(M\cap S_i))-h_i(L).
$$
先加入 $L\cap S_i$，再加入 $M\cap S_i$，最后一段在较多干扰 $L$ 给定时只会减小。于是 $L$ 上按原证明得到 $\mathcal J_\beta(Y)$。中段若 $j\in S_X$，负项 $X$ 已抵消和读数的正项。若 $j\in M$，正项的系数是 $1-\sum_{i\in T_j}w_i\le r$。这些非负增量之和至多是从 $L$ 只添加 $M$ 的增量，因为去掉其他干扰使每一项不减。更后面没有正项，故得 (1)。$\square$

## 2　标量高斯的一个精确比较

现在四槽都是实数，所有输入高斯，$G$ 非退化。给每个 $T$ 将相同 $T_j$ 的信号相加，协方差为 $A_T\succeq0$。设 $B=\mathrm{Cov}(Y)$。式 (1) 右端使用正项
$$
       (1-r)h_F(B)+r h_F(B+\sum_T A_T)
                  +c h_B(X_1,X_2\mid F)+\beta h_B(U\mid X),
$$
每个负项 $i$ 则使用 $B+\sum_{T:i\notin T}A_T$。这里 $h_F(B)$ 等指相应协方差下的高斯熵。注意全部负项共用同一个 $B$。

对七个负项引入正数 $m_i$，按读数顺序写成 $(a_1,a_2,a_3,b_1,b_2,b_3,d)$。在 $(F,X_1,X_2,U)$ 次序下，令 $K$ 为二次型
$$
        \sum_i a_i x_i^2+\sum_i b_i(x_i-u)^2+d u^2,\qquad
                              x_3=F-x_1-x_2
$$
的矩阵。$K_1$ 限于 $F=0$，$K_3=d+\sum b_i$。去掉 $T$ 中的项得 $K^{(T)},K_1^{(T)}$。保留项仍张满全空间，三个删项类型逐一可见。置
$$
 h=\det K/\det K_1,\qquad h_T=\det K^{(T)}/\det K_1^{(T)},\quad e_T=h_T/h ,
$$
即在 $F=1$ 上的最小能量及其比值。定义
$$
 \begin{aligned}
  J(m)&=\sum_i w_i\ln m_i-\ln\det K+k\ln\det K_1-(\beta-c)\ln K_3,\\
  C_*&=2c\ln c+\beta\ln\beta-\sum_i w_i\ln w_i,\\
  g(e)&=\begin{cases}
       0 & e\ge r,\\
       (1-r)\ln\frac{1-r}{1-e}+r\ln\frac r e & 0<e<r .
       \end{cases}
 \end{aligned}
$$

**引理。** 对任意多个高斯数组分量及任意中间协方差，
$$
      2\widehat{\mathcal J}\ \le\ C_*+
                       \sup_{m_i>0}\{J(m)+\max_T g(e_T)\}.            \tag{2}
$$
其中 $T$ 只须遍历七个集合。

**证明。** 使用 [1798 第 1 节](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) 的恒等式 $-w\ln v=\sup_{m>0}(w\ln m-mv+w-w\ln w)$。基准噪声的二次费用用 $K$，第 $T$ 组新增信号则恰用 $K^{(T)}$。固定基准噪声的和方差 $s$ 及各组新增的和方差 $z_T$。基准噪声消去后三个变量时的两个条件熵和费用，与 1798 完全相同，和方差部分的费用为 $hs$。具体地，按后三个变量的逆序配方，得到各条件块的主元，再用使新块独立的高斯律达到最优。各新增信号的费用至少 $h_T z_T$，在对应最小能量方向用秩一信号即取等。

所以与 1798 的同一对偶点相比，唯一的可能增加为
$$
 \sup_{s>0,\ z_T\ge0}
 \left[(1-r)\ln s+r\ln(s+\sum z_T)-hs-\sum h_T z_T\right]
                        -\sup_{s>0}(\ln s-hs).
$$
给定总新增方差，全部放在最便宜的一组。写 $e=\min_T e_T$，用 $s$ 及 $v=s+\sum z_T\ge s$ 作变量。若 $e\ge r$，最优在 $s=v=1/h$。若 $e<r$，最优在 $s=(1-r)/(h(1-e)),\ v=r/(he)$。代入分别得零和 $g(e)$，后者在此区间递减。若没有中间项，直接用零上界即可。由 1798 式 (2) 得 (2)。$\square$

式 (2) 的第一步允许放宽费用，第二步在放宽后的标量高斯问题中精确消元。在 $e_T$ 很小时，$g$ 的第一项为负，下一篇会保留这部分。

---

<a id="english"></a>

# Retaining the common noise reduces all middle terms to one sum pivot

Use [1803](1803_a_submodular_cut_bound_for_gaussian_arrays_with_arbitrary_message_overlap.md#main) throughout its interval with no intermediate covariance condition. Keep the chosen minimizing sets for negative terms and sort by $C_j$ as there. Put
$$
 L=\{j:C_j<\beta\},\quad M=\{j:\beta\le C_j<\beta+k,\ j\notin S_X\},
 \quad T_j=\{i\in[7]:j\notin S_i\}\quad(j\in M).
$$
Each $T_j$ consists of two originals, one translated observation, or the translation. Let $Y=G+\sum_{j\in L}Z_j$. Then
$$
 \widehat{\mathcal J}\le\mathcal J_\beta(Y)
       +r[h_F(L\cup M)-h_F(L)]-\sum_i w_i[h_i(L\cup(M\cap S_i))-h_i(L)] .
$$
Indeed retain the cost cancellation and the full, sum and $X$ chains in 1803. For the other negative terms add $L\cap S_i$ first and then $M\cap S_i$. This gives
$$
 h_i(S_i)\ge h_i(\varnothing)+\sum_{j\in L\cap S_i}\Delta_{i,j}
                        +h_i(L\cup(M\cap S_i))-h_i(L)
$$
by diminishing increments. The prefix yields the actual objective at $Y$. In the middle the $X$ term cancels the sum contribution whenever $j\in S_X$. Otherwise the positive coefficient is $1-\sum_{i\in T_j}w_i\le r$. Removing other intermediate interference only increases those sum increments, proving the bound for general independent summands with finite entropies.

**Scalar Gaussian reduction.** Let $B$ be the covariance of $Y$ and group signals by $T_j$, with aggregate covariances $A_T$. The positive sum term now has weights $1-r,r$ at $B$ and $B+\sum A_T$ respectively. The other conditional entropies use $B$, and each negative term $i$ uses $B+\sum_{T:i\notin T}A_T$.

For seven positive precisions $m=(a_1,a_2,a_3,b_1,b_2,b_3,d)$ let $K$ be the matrix of
$$
   \sum a_i x_i^2+\sum b_i(x_i-u)^2+d u^2,\qquad x_3=F-x_1-x_2
$$
in coordinates $(F,x_1,x_2,u)$, with $K_1$ restricted to $F=0$ and $K_3=d+\sum b_i$. Deletion of the terms in $T$ gives $K^{(T)},K_1^{(T)}$. The retained rows span the space in each case. Define
$$
 h=\det K/\det K_1,\quad h_T=\det K^{(T)}/\det K_1^{(T)},\quad e_T=h_T/h,
$$
$$
 J(m)=\sum w_i\ln m_i-\ln\det K+k\ln\det K_1-(\beta-c)\ln K_3,\quad
 C_*=2c\ln c+\beta\ln\beta-\sum w_i\ln w_i.
$$
Write $g(e)=0$ for $e\ge r$ and $g(e)=(1-r)\ln((1-r)/(1-e))+r\ln(r/e)$ otherwise. We claim
$$
            2\widehat{\mathcal J}\le C_*+\sup_{m_i>0}[J(m)+\max_T g(e_T)].
$$
Apply the logarithmic precision identity of [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main). The base quadratic uses $K$ and each group uses exactly $K^{(T)}$. Fix sum variances $s$ at the base and $z_T$ in the signals. Completing squares in reverse order for the last three variables gives exactly the conditional contributions of 1798 with remaining base cost $hs$. Each signal contributes cost at least $h_T z_T$, with equality for a rank-one signal along the minimizing direction at unit sum. The possible increase at fixed precisions is therefore
$$
 \sup_{s>0,\ z_T\ge0}
 \left[(1-r)\ln s+r\ln(s+\sum z_T)-hs-\sum h_T z_T\right]
                           -\sup_{s>0}(\ln s-hs).
$$
Put the entire new variance into the cheapest group and set $e=\min_T e_T$, $v=s+\sum z_T$. If $e\ge r$ the maximum uses $v=s=1/h$. Otherwise the optimum is $s=(1-r)/(h(1-e)),v=r/(he)$. This gives exactly $g(e)=\max_Tg(e_T)$ after the first relaxation. With no middle terms use zero. $\square$
