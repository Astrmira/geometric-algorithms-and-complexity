# 2351　两种一维移动只多出一个交换子方向时，八维恰好足够

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2345](2345_a_uniform_bound_for_interleaved_derivations_on_a_column.md) · [2350](2350_local_parameters_for_simultaneous_point_and_line_motions.md) · [有限核验](../experiments/handbook_20261223/two_sided_rank_contact_and_flag_derivations.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把一般上界换成八

用 [2345](2345_a_uniform_bound_for_interleaved_derivations_on_a_column.md#s1) 的域。仅取两个导子 $X,Y$，假设它们与全部交换子的张成维数至多三，且
$$
                   X^2 w\in\langle w,Xw\rangle,\qquad
                   Y^2 w\in\langle w,Yw\rangle .
$$
则所有导子词作用于 $w$ 后的总张成维数至多八。

转到 [2345](2345_a_uniform_bound_for_interleaved_derivations_on_a_column.md#s2) 的分次模，记两算子为 $x,y$，记 $z=xy-yx$。若第一层维数小于二，则交换子不再给新方向。若第一层维数等于二，第二层至多增加一维。两种情形中第三层都是零，故 $z$ 与 $x,y$ 均交换。在生成向量 $v$ 上有 $x^2v=y^2v=0$。

直接计算
$$
             x^2y^2-y^2x^2=4zxy-2z^2,\qquad
                            zxyv=\tfrac12 z^2v .
$$
给后一式左乘 $x$，用 $x^2yv=2zxv$ 得 $z^2xv=0$。左乘 $y$，用 $yxyv=-zyv$ 得 $z^2yv=0$。所以 $z^3v=z^2(xy-yx)v=0$。把 $z$ 排在最前，$y$ 排在最后，$y$ 的次数至多一。若后面有一个 $y$，前面的 $x^2$ 可用 $2zx$ 代换。这样只需
$$
                    v,\ xv,\ yv,\ xyv,\ zv,\ zxv,\ zyv,\ z^2v .
$$
若要算分次，$0,1,2,3,4$ 层的维数依次至多 $1,2,2,2,1$。

<a id="s2"></a>

## 2　平面点线本身取到八

在 $F=\mathbb R(t,s,b)$ 中令 $y=st+b$，取
$$
             X=\partial_t,\qquad Y=\partial_s-t\partial_b .
$$
第一种运动固定行，第二种固定点，交换子为 $-\partial_b$。把矩阵
$$
                  (t,y,1)^\top(s,-1,b)
$$
的九个元素排成列 $w$。每种运动都只使其中一个因子作一次变化，故 $X^2w=Y^2w=0$。矩阵迹恒为零，去掉 $-y$ 一项即可。其余八项可去符号写为
$$
                     1,\quad t,\quad s,\quad b,\quad
                     ts,\quad tb,\quad ys,\quad yb .
$$

在 $t=s=b=0$ 处，令 $Z=[X,Y]$，看
$$
                 w,\ Xw,\ Yw,\ XYw,\ Zw,\ ZXw,\ ZYw,\ Z^2w .
$$
在上述八项上，前五列独立读取常数项、$t,s,ts,b$，其中 $XY$ 还可混入一次 $b$ 项。后面三列读出 $tb,sb,b^2$，相应非零系数的模为 $1,1,2$。所以这个子式在原点不为零，域上也不为零，八维取到。

第三个方向来自交替移动。若一开始就把两种一阶导数看成可交换，便得不到平面旗的这个例子。这里的假设是所有交换子一起只张成三维以内，不能只根据原点线有三个自由坐标就给任意附加记录使用这个上界。
