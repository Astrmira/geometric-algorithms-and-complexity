# 2300　短整关系在另一张表上仍为零，任意有理子空间能多出多少秩

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2284](2284_one_height_charge_for_lacunary_integral_forms.md) · [2299](2299_power_precision_and_rank_defect_after_short_lifts.md) · [有限核验](../experiments/handbook_20261223/short_relations_nearby_columns_and_determinant_orders.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把取模和素数都去掉

令 $A:\mathbb Z^n\to\mathbb Z^s$ 为整数线性映射，$P$ 是有 $n$ 列的任意有理矩阵。假设对某个 $L>0$ 有
$$
 \forall v\in\mathbb Z^n,\quad
     \|v\|_2\le e^L,\quad Av=0\quad\Longrightarrow\quad Pv=0.        \tag{1}
$$
对任何有理子空间 $T\subset\mathbb R^n$，置
$$
 U=T\cap\ker A,\qquad d=\dim AT,\qquad
 t=\dim PU=\operatorname{rank}((A,P)|_T)-d .
$$
$(A,P)$ 表示两个输出上下拼接。以下的高度 $H$ 是 [2284](2284_one_height_charge_for_lacunary_integral_forms.md#s1) 的对数余体积。若 $t>0$，则
$$
 \boxed{\quad
        t(L-\tfrac12\ln t)\ \le\ H(U)\
                   \le\ H(T)+d\ln\max(1,\|A\|_{\rm op}) .
       \quad}                                                      \tag{2}
$$
$p$ 及模 $p$ 秩都不出现。$T$ 可以事后选，高度只付一次。甚至不要求 $P$ 的项短。

**证明。** 记 $U_0=U\cap\ker P$，在 $U_0$ 上挑 $\dim U_0$ 个坐标，使坐标限制在 $U_0$ 上可逆。将这些坐标同时设为零，与 $U$ 取交得到 $V$。于是 $\dim V=t$，$V\cap U_0=0$，且 $H(V)\le H(U)$。最后一句可对正交补看，$V^\perp$ 由 $U^\perp$ 添若干单位坐标向量得到，外积长度不增，饱和后更不会增。

由 (1)，$V$ 的非零格点均长于 $e^L$。在 $V$ 内取正交坐标，边长 $e^L/\sqrt t$ 的半开立方体模 $V\cap\mathbb Z^n$ 时单射，故其体积至多为 $e^{H(V)}$。这给出左边不等式。右边把 $U^\perp$ 看成 $T^\perp$ 加 $A$ 的 $d$ 条行，仍用外积长度即可。$\square$

<a id="s2"></a>

## 2　去掉共同整因子

写 $\Lambda_T=T\cap\mathbb Z^n$。右边还可用精确公式
$$
          H(U)=H(T)+\sum_{j=1}^d \ln\sigma_j(A|_T)
                          -\ln\operatorname{covol}(A\Lambda_T).    \tag{3}
$$
非零奇异值按两侧的欧氏结构计算。取 $\Lambda_T$ 的格基，先放 $\Lambda_U$ 的格基，再放像格基的原像。这确是格基，因为投影到像以后再减掉原像，剩下的就在核格中。其余体积是 $e^{H(U)}$ 乘后面各列在 $T\ominus U$ 上的投影体积。该投影平行体经 $A$ 后变为像格平行体，体积乘全部非零奇异值。相消即得 (3)。因 $A\Lambda_T$ 为整格，其余体积至少为一。

特别地，取 $T=\mathbb R^n$，若 $A$ 的极大非零子式有很大的公因子，只算矩阵项的最大值会丢掉这部分。把 $A$ 的各行同时乘相同整数并不改变 (3)。

<a id="s3"></a>

## 3　可用的反向结论

若 $H(T)+d\ln\max(1,\|A\|_{\rm op})< L-\tfrac12\ln n$，则 $P|_T$ 一定通过 $A|_T$ 因子化。即在 $AT$ 上存在唯一线性映射 $F$ 使 $P v=F A v$ 对 $v\in T$ 成立。若只知 (2) 的右边很小而未过此阈值，仍可去掉 $T$ 中至多 $t$ 个方向，再得到因子化。确实，只需取 $\ker A\cap T$ 中 $\ker P\cap U$ 的一个补空间，再在 $T$ 中取其一个含 $\ker P\cap U$ 的补空间。
