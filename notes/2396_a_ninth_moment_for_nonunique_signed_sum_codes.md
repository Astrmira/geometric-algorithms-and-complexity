# 2396　四列平移的九次混合矩与拆法的四分之一次幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1751](1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md) · [2395](2395_sharp_nine_quarters_with_small_translation_entropy_growth.md) · [有限核验](../experiments/handbook_20261223/six_readings_and_the_ninth_translation_moment.py)

<a id="main"></a>

<a id="s1"></a>

## 1　内层九次，外层四分之一次

给定任意有限的四元组集合 $\mathcal X$，不许同一个四元组重复，但允许任意多个四元组有同一个 $F$。每个 $x$ 允许一份非空有限平移集 $\mathcal V_x$，大小为 $m_x$。原位和移后清单大小分别为 $K_i,L_i$，$0\le i\le3$。写
$$
              N_f=\sum_{x:F(x)=f}m_x^9,\qquad
              Z=\sum_{f:N_f>0}N_f^{1/4}.
$$
按 $N_f^{1/4}/Z$ 抽 $f$，再按 $m_x^9/N_f$ 抽 $x$，最后在本条平移中均匀抽 $V$。对所得平移边缘取 [2395](2395_sharp_nine_quarters_with_small_translation_entropy_growth.md#s1) 的 $d_\pm$，所有熵用自然对数。

**定理。** 有
$$
           Z\le \exp\!\left(\tfrac14\min(25d_-,26d_+)\right)
                       \prod_{i=0}^3 K_i^{1/4}L_i^{3/4}.           \tag{1}
$$
平移频率要用上面的三步抽样计算。无需对各个主码分开控制增长。

从 [2395](2395_sharp_nine_quarters_with_small_translation_entropy_growth.md#s2) 的 (2) 开始就可以保留一整项 $H(X\mid F)$。因为
$$
       f+H(X\mid F)+h=H(X,V)\le p+\sum u_i .
$$
其它两处只需 $F$ 由 $X$ 确定。相加得到
$$
        4H(F)+H(X\mid F)+9H(V\mid X)
          \le\sum x_i+3\sum y_i+\min(25d_-,26d_+).                 \tag{2}
$$
由三步概率直接取对数，左边恰为 $4\ln Z$，所以 (1) 成立。还可把左边增加 $\sum_i H(X_i\mid V)-H(X\mid V)$，从而在逼近等号时限制各列给定平移后的依赖。

<a id="s2"></a>

## 2　外幂的尺度限制

保持单条记录的平移总幂为 $9/4$，考虑
$$
               Z_b=\sum_f\left(\sum_{x:F(x)=f}
                                    m_x^{9/(4b)}\right)^b ,
                \qquad b>0 .
$$
$0<b\le1/4$ 时，逐个主码用未归一化的幂和范数比较，得 $Z_b\le Z$。若要把 $b$ 再增大，即使平移独立于全部原位，平移的和差熵增量均为常数，也不可能在四个槽预算均为 $K$ 时维持 $O(K^4)$。

取 $\mathcal X=\{0,\ldots,n-1\}^4$，每条平移集都为 $\{0,\ldots,n-1\}$。各清单大小不超过 $2n$。主码 $f$ 在 $[0.95n,1.05n]$ 的每个整数，前三个正号项分别选在 $[0.48n,0.52n]$ 内，负号项由方程唯一确定，确实落在允许区间。故
$$
          Z_b\gtrsim_b n^{1+3b+9/4}.
$$
只要 $b>1/4$，指数就超过四。该例的平移均匀，$d_\pm\le\ln2$。只留每个主码的一条记录时，$9/4$ 的最优性由 [2395](2395_sharp_nine_quarters_with_small_translation_entropy_growth.md#s4) 的另一个例子给出。

<a id="s3"></a>

## 3　一个相对已知临界值的直接检验

若 $F$ 单射，各条都有 $M$ 个平移，八个清单均不超过 $K$，且记录数为 $S$，则
$$
 \frac{\ln(K^4/S)}{\ln M}
     \ge \frac94-\frac{\min(25d_-,26d_+)}{4\ln M}\qquad(M>1).
$$
所以 [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md) 的有限表若要严格越过 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md) 的 $\beta_G$，必须同时满足
$$
 d_->\frac{9-4\beta_G}{25}\ln M>0.04958\ln M,\qquad
 d_+>\frac{9-4\beta_G}{26}\ln M>0.04768\ln M .
$$
这只要求统计全部平移的出现次数，再做一次和、差分布计算。主码有多种拆法时可以改用第一节。上述限制只用于判断这种表的能力，不能推出原平面问题的上界。
