# 2163　给较低次的约束减半计费，控制任意子表的精度增量

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md) · [2162](2162_projecting_observations_removes_the_old_covolume.md) · [有限核验](../experiments/handbook_20261223/sheared_lattices_and_common_deductions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只看最高次观察

取 [2162](2162_projecting_observations_removes_the_old_covolume.md) 的前 $j$ 级。去掉因子 $1/g$ 后，把没有观察列时待极小化的函数记为
$$
       F_{j,h}(K)=\sum_{k=1}^j[C_{k,h}(K_k,K_{k-1})+H(K_k)] .
$$
$F_{0,h}=0$。写 $U=K_j,\ V=K_{j-1},\ B=K_{<j}$。把全部观察放在第 $j$ 级，定义
$$
\begin{split}
  T_h(U,V;Y)&=C_{j,h}(U,V)+H(U)+L_\eta(\Pi_{U^\perp}Y),\\
  r_{j,h}(Y)&=g^{-1}\min_{U,B}
     [T_h(U,V;Y)+F_{j-1,h}(B)],\\
  r^-_{j,h}(Y)&=g^{-1}\min_{U,B}
     [T_h(U,V;Y)+\tfrac12 F_{j-1,h}(B)] .
\end{split}
$$
仍取 $\eta=e^{-g}$。较低次的费用减半时，保留 $C_{j,h}$ 里的 $H(V)$。第一阶两者相同。

对 $h'\le h$ 写
$$
        G_j(Y)=r_{j,h'}(Y)-r^-_{j,h}(Y)\ge0 .
$$
当 $Y$ 固定不动，各轮精度区间内部不交时，有
$$
  \sum_i G_{i,j}(Y)
  \le g^{-1}L_\eta(Y)+
      \sum_i[r_{j,h_i}(Y)-r^-_{j,h_i}(Y)] .                  \tag{1}
$$
第一项用单调性及全零子空间试算。第二项只在各轮较粗的一端读数。

<a id="s2"></a>

## 2　子表

对任意子列阵 $Z$，包括空阵，有
$$
       \tfrac13 r_{j,h'}(Z)\le r_{j,h}(Z)+G_j(Y).             \tag{2}
$$
更一般地，只要 $ZZ^*\preceq YY^*$ 就成立。此时可用 $Z$ 及剩余半正定阵的平方根作 $Y$ 的列，所有涉及 $Y$ 的值都不变。

**证明。** 取 $r_{j,h'}(Y)$ 的极小点 $(U,B)$ 及 $r_{j,h}(Z)$ 的极小点 $(U',B')$，次一级分别为 $V,V'$。在 $r^-_{j,h}(Y)$ 中试用 $(U+U',B+B')$。只看 $T$ 的差额，由联合次模性有
$$
\begin{split}
 &T_{h'}(U,V;Y)+T_h(U',V';Z)-T_h(U+U',V+V';Y)\\
 &\quad\ge T_h(U\cap U',V\cap V';Z)+T_{h'}(U,V;Y)-T_h(U,V;Y)\\
 &\quad\ge T_{h'}(U\cap U',V;Z)-H(V).
\end{split}
$$
末步把 $V\cap V'$ 扩到 $V$，投影后的行列式只减。又对固定 $V$，
$$
    L_{h'}(\Pi_{V^\perp}A_j|_U)-L_h(\Pi_{V^\perp}A_j|_U)
$$
在 $U$ 扩大时不减。确实，在目标空间取奇异值的平方，所得正半定阵随 $U$ 扩大而增加，逐个特征值应用递增函数
$\tfrac12\ln((1+x/h'^2)/(1+x/h^2))$ 即可。

其余项由单调性和次模性满足
$$
  F_{j-1,h'}(B)+F_{j-1,h}(B')-\tfrac12 F_{j-1,h}(B+B')
     \ \ge\ \tfrac12 F_{j-1,h'}(B).
$$
记 $F=F_{j-1,h'}(B)$，$T=T_{h'}(U\cap U',V;Z)$，则 $F\ge2H(V)$，$T\ge H(V)$。所以
$$
                  T-H(V)+F/2\ \ge\ (T+F)/3.
$$
用 $(U\cap U',B)$ 试算 $r_{j,h'}(Z)$ 即得 (2)。

<a id="s3"></a>

## 3　移走背景

沿用 [2162](2162_projecting_observations_removes_the_old_covolume.md#s1) 的 $n$ 对列。令 $D_j$ 是差列阵，$X_{j-1}$ 取两端全部原列。对任意第 $j$ 级背景 $Y$，
$$
 \tfrac12 r_{j-1,h}(X_{j-1})
 \le G_j(Y)+r_{j,h'}(Y+D_j)-r_{j,h'}(Y)+O(jnM/g).          \tag{3}
$$
这里第零级的 $r_{0,h}(Z)$ 直接取 $g^{-1} L_\eta(Z)$。证明时用 [2162](2162_projecting_observations_removes_the_old_covolume.md#s1) 的交换，在旧精度处留下两级观察。把 $F_{j-1,h}$ 分成两半，一半留给 $Y$，另一半和下一级的观察费用合计至少是 $\tfrac12 g r_{j-1,h}(X_{j-1})$。分别极小化即可。第一阶直接用第零级的约定。

(2) 和 (3) 都只付同一类 $G$。前者应付每轮选的实列阵变化，后者允许相邻两次抽样的比例不同。式 (1) 右端第二项是否小，需要另行检查。
