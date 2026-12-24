# 1182　五维中每组法向量秩至多三时的无损切割界

2026-12-24 UTC · [大室规模条件](1173_an_almost_quadratic_size_allowance_for_the_large_chambers_in_every_fixed_dimension.md#main) · [按组投影](1180_filling_by_pulling_back_three_dimensional_partitions_in_several_normal_spaces.md#main) · [固定方向](1181_translations_preserve_the_normal_spaces_through_sampling_and_the_change_of_test_input.md#main) · [手册原题，§47.6 第 7 问](https://arxiv.org/pdf/1702.03676#page=22) · [English proof](#english)

<a id="main"></a>

## 1　五维的一个输入类

**定理 1。** 在 $\mathbb R^5$ 中给定 $n$ 张有标号的闭四维单形，有公共点的无序五元组数为 $m$。若全部支撑法向量可分入至多 $T_0$ 个三维线性子空间，则对每一 $1\le r\le n$，存在至多
$$
                \boxed{O_{T_0}\bigl(r^4+m(r/n)^5\bigr)}           \tag{1}
$$
只单形的 $(1/r)$ 切割。每只开单形遇到的原标号数至多 $n/r$。常数与这几个子空间的相对位置无关。允许每个子空间内有任意多个不同的法向方向。

**定理 2。** 同样的结论在任意固定 $d\ge5$ 下以
$$
                     O_{d,T_0}(r^{d-1}+m(r/n)^d)
$$
成立，只要可如此分组并且下列条件之一成立。

1. 所有法向量合计秩至多五。
2. 至多有两组。

第二种情形甚至允许两组各有秩三且合计秩六。更一般地，以下证明只需要分组后对于每只大室中的新面有 1180 的规模指数至多二。

<a id="calculation"></a>

## 2　一次归纳中同时选规模与穿越数

固定 $d,T_0$，先不固定放大率 $s$。取 1173 第 4 节的 $0<\kappa<1/8$。令 $b=s^\beta$，$\beta$ 稍后取足够小。在 1157 的每只严格内框中，对每个简单室记其顶点数为 $v$，旧面数为 $g$，新面数为 $h$。有
$$
       g\le C_d b^{d+3},\qquad h\le C_d s\log(s)b^{d+3}.
$$
当 $v\le s^{1+\kappa}$，直接使用 1173 第 4 节。同一份单形划分满足每维 $1\le k\le d-2$ 的穿越界 $O_d(s^{k-\xi_0})$，其中 $\xi_0>0$，且 $v>s^{1/2}$ 时规模至多 $C_d v^{5/4}$。更小的室只需 $O_d(v)$。

当 $v>s^{1+\kappa}$，旧面照旧保留。新面来自第二批样本，故法向量继承原有分组。用 1180 式 (1)。先使 $\beta$ 充分小，再取 $s$ 大到可吸收常数和对数。对所有 $1\le k\le d$ 同时得到
$$
   \#\{\text{遇给定 }k\text{ 维平面的开单形}\}
        \le s^{\,\min(2,\lfloor k/2\rfloor)+\kappa/2}.            \tag{2}
$$
具体地，若 1180 中 $A$ 的指数为 $C$，可要求 $\beta(d+3)(C+2)<\kappa/4$。每个 $1\le k\le d-2$ 的指数都至多 $k-1/2$。取 $k=d$，规模有
$$
               s^{2+\kappa/2}<v^{2-\kappa/2},
$$
因为 $(1+\kappa)(2-\kappa/2)>2+\kappa/2$。这一步用到了大室的顶点数下限。仅有近二次的面数估计不能直接处理所有室。

<a id="finish"></a>

## 3　还原到原问题的配额

令 $\tau=\kappa/2$，$\xi=\min(\xi_0,1/2)$。因此 1173 第 3 节需要的规模界和 $s^{k-\xi}$ 界同时成立。再按该节缩小 $\beta$，以上各严格不等式仍可保持。小室按顶点总数支付，大室中有全新顶点的按真实交或原边界面支付，其他大室按旧面上顶点数平方和支付。截面在自身编号的系数为 $o(s^{d-1})$，其余到访进入更高编号。

关于方向限制，应用 1181 使原标号只作平移。抽样、测试输入和内框极限中唯一需要继承方向的对象是原支撑。旧面可以任意转动。于是 1158 第 4–5 节的加权归纳及末端处理给出所需界，放大率固定后常数只依赖 $d,T_0$。全部计数均针对原片，$m$ 不替换为延长支撑的交点数。$\square$

<a id="example"></a>

## 4　范围

例如五维中可以任意混合
$$
             (a,b,c,0,0),\qquad(0,0,u,v,w)
$$
两类非零法向量，甚至可再加固定多组任意三维子空间中的方向。支撑偏移和片内形状均自由。即使 $m=0$，式 (1) 也没有对数损失。一般位置的一长串五维方向不满足固定组数要求，故这尚未证明五维原问。

<a id="english"></a>

## English proof

For labelled four-simplices in five-space whose support normals lie in a fixed union of $T_0$ linear spaces of dimension at most three, the cutting size is $O_{T_0}(r^4+m(r/n)^5)$. In dimension $d\ge5$ the same argument works if the combined rank is at most five or there are at most two groups.

Use Note 1173 up to $v=s^{1+\kappa}$ vertices per chamber. Above this threshold apply Note 1180 to the new facets, keeping the old frame inequalities. For sufficiently small initial sampling exponent the number of open simplices meeting any $k$-flat is at most (2). This saves a fixed power from $s^k$ in every positive test dimension. For total size it gives $s^{2+\kappa/2}<v^{2-\kappa/2}$. These simultaneous bounds satisfy the large-chamber criterion of Note 1173. By Note 1181 the successive test inputs may be translates with fixed normals. The weighted induction of Note 1158 gives the claim for actual labelled intersections, including degeneracies.
