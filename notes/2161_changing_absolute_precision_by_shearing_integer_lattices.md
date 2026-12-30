# 2161　实数线性读数在相邻精度之间的秩交换

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2143](2143_first_differences_with_separate_parameters_for_each_pair.md) · [2149](2149_first_separation_at_exponentially_small_gaps.md) · [有限核验](../experiments/handbook_20261223/sheared_lattices_and_common_deductions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把精度放进剪切格

[2143](2143_first_differences_with_separate_parameters_for_each_pair.md) 可以截断共同的形式级数。[2149](2149_first_separation_at_exponentially_small_gaps.md) 在实数表上要求两端对数精度有相应的比值。这里单看一次交换，改用对数精度的差。中间量保留整数关系的体积。

取标准整数格的有限维实欧氏空间 $E_0,\ldots,E_d$，线性映射 $A_j:E_j\to E_{j-1}$ 可以有任意实系数。对有理子空间记
$$
  H(K)=\ln\operatorname{covol}(K\cap\mathbb Z^n),\qquad
  L_h(T)=\tfrac12\ln\det(I+T^*T/h^2).
$$
余体积在本身的实张成空间内量取，零维时为一。固定正权 $a_j$ 和 $K_0=0$，写
$$
 C_{j,h}(U,V)=H(U)+H(V)+L_h(\Pi_{V^\perp} A_j|_U),\qquad
 F_h(K)=\sum_{j=1}^d a_j C_{j,h}(K_j,K_{j-1}).
$$
给任意观察子空间组 $W=(W_1,\ldots,W_d)$，定义
$$
 r_h(W)=\min_K\left(F_h(K)+\sum_{j=1}^d
   [\dim(W_j+K_j)-\dim K_j]\right).
$$
下标 $h$ 变小时 $r_h$ 只增不减。它对 $W$ 单调、次模，零点为零，增量至多是相应的维数增量。最小值取到。事实上取 $K=0$ 就有上界，每个候选空间的本原整数外积长度因此有界，只有有限种选择。

证明次模性时，在 $E_j\oplus E_{j-1}$ 上作固定剪切
$$
              (u,v)\longmapsto(u,v+h^{-1}A_ju).
$$
$C_{j,h}$ 是两格直积经剪切后的对数余体积，先取第二格再作正交投影即可看出。两子格交的基各自扩充为基，把两组新增向量都投影到交的正交补。两组并起来的体积至多是各自体积之积，和格再饱和只会降低体积。这就给出 $C_{j,h}$ 对两输入一起的次模性。另有 $\dim(W+K)$ 对两输入一起次模，因为两和空间之交包含两交空间之和。减去模函数 $\dim K$ 不影响次模性。对两组极小点用和与交试算，得 $r_h$ 的结论。

<a id="s2"></a>

## 2　一次交换

设有 $n$ 对整数列 $(u_{e,j},v_{e,j})\in E_j^2$，$u_{e,0}=v_{e,0}=1$，$E_0=\mathbb R$。对所有 $j$ 设
$$
 A_ju_{e,j}=s_e u_{e,j-1},\quad
 A_jv_{e,j}=t_e v_{e,j-1},\qquad
 \max(\|u_{e,j}\|,\|v_{e,j}\|)\le e^M,\quad M\ge1 .
$$
向量和系数都允许重复。设
$$
             h'e^g\le |s_e-t_e|\le h,\qquad g>0 .
$$
记 $P_j=\operatorname{span}\{u_{e,j}-v_{e,j}\}$，$P_0=0$。$X_k$ 是两端的全部列在第 $k$ 层张成的空间。加下标空间时只动这一层。对 $2\le j\le d$ 和任意 $W$，若 $a_j g\ge1$，有
$$
 r_h(W+X_{j-1})\le r_{h'}(W+P_j)
 +\frac{H(K_{j-1})}{g}
 +O\left(n M\left(\frac1g+\sum_{k\le\min(d,j+1)}a_k\right)\right),                 \tag{1}
$$
其中 $K$ 为右侧 $r_{h'}(W+P_j)$ 的任一极小点。对 $j=1$ 把左边换成
$$
                   r_h(W)+\mathbf 1_{\{n>0\}}.
$$
此时没有旧格的高度项。

这里只动前 $j$ 层。把 $P=(P_1,\ldots,P_j,0,\ldots,0)$ 加给 $K$，由次模性，
$$
         F_h(K+P)\le F_h(K)+O\left(nM\sum_{k\le\min(d,j+1)}a_k\right).
$$
具体说，$P_k$ 可由至多 $n$ 个差列生成。剪切后在下层模掉 $P_{k-1}$ 会留下
$(s_e-t_e)u_{e,k-1}/h$ 的投影，范数至多 $e^M$。在 $k=j+1$ 处只须付 $H(P_j)$。

设
$$
 q=\dim(P_j+K_j)-\dim K_j,\quad V=K_{j-1}+P_{j-1},\quad
 r=\dim(X_{j-1}+V)-\dim V.
$$
右边在 $j$ 的观察费用减去左边用 $K+P$ 试算的费用，恰为 $q$，即使 $W_j$ 已经包含一些差列也成立。左边在 $j-1$ 至多多花 $r$，其余各层费用不增加。$j=1$ 时 $r=\mathbf 1_{\{n>0\}}$。所以只需估计 $r-q$。

<a id="s3"></a>

## 3　只花精度的差额

设 $l=r-q>0$。选出 $r$ 个 $u_{e,j-1}$，使它们投影到 $V^\perp$ 后线性无关，记投影列阵为 $B$。把这些整数列接到 $V$ 的格基以后，外积长度至少为一，故
$$
            \prod_{b=1}^r\sigma_b(B)\ge e^{-H(V)} .
$$
奇异值按降序排列。相应的 $j$ 层差列排成矩阵 $D$。在某个 $l$ 维系数空间 $Z$ 上 $DZ\subseteq K_j$，且
$$
        \Pi_{V^\perp}A_j D|_Z=B\operatorname{diag}(s_e-t_e)|_Z .
$$
记 $T=\Pi_{K_{j-1}^\perp} A_j|_{K_j}$。两列阵 $B,D$ 的任意前 $k$ 个奇异值之积都至多 $\exp(O(nM))$，由平方和至多 $4ne^{2M}$ 及算术几何平均即可。

令 $c$ 是 $T$ 的前 $l$ 个奇异值中大于 $h$ 的个数。把 $Z$ 再限制到维数 $l-c$，使 $D$ 的像在 $K_j$ 内垂直于 $T$ 的前 $c$ 个右奇异方向。由限制到余维 $q+c$ 的交错不等式，限制后右端的各奇异值至少是未限制时第 $q+c+1$ 到第 $r$ 个相应的奇异值。取第 $l-c$ 外幂得
$$
 (h'e^g)^{l-c}\prod_{b=q+c+1}^{r}\sigma_b(B)
   \ \le\ \prod_{b=c+1}^l\sigma_b(T)\exp(O(nM)).
$$
左边的乘积至少为 $\exp(-H(V)-O(nM))$。因 $h/h'\ge e^g$，每个 $b\le c$ 在 $L_{h'}(T)-L_h(T)$ 中至少贡献 $g-\frac12\ln2$。对 $c<b\le l$，贡献至少为 $\ln(\sigma_b(T)/h')-\frac12\ln2$。由此
$$
     (r-q)g\le L_{h'}(T)-L_h(T)+H(V)+O(nM).
$$
$H(V)\le H(K_{j-1})+H(P_{j-1})$，且 $H(P_{j-1})=O(nM)$。用 $a_j g\ge1$ 吸收行列式差额即证。

<a id="s4"></a>

## 4　线性读数

每个站点 $p$ 存一个实向量 $y_p\in\mathbb R^b$，每次用可单独选短整数列 $z$，读数为 $z\cdot y_p$。将 $(1,z)^{\otimes j}$ 放到站点的独立直和分量，在第一个槽收缩 $(0,y_p)$，就满足上面的递推。第一级收缩后把各站点结果相加。若 $\ln\|(1,z)\|\le H_*$，可用 $M=dH_*+1$，每个站点在第 $j$ 级的全部版本合起来维数至多 $\binom{b+j}{j}$。这里没有约束 $y_p$ 的大小，也无需预建各站点共同的有限值表。
