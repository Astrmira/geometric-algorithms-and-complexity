# 2454　改变水平时也读一次导数，消去沿曲线传递中的小分母

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2453](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同时展开两个变量

沿用 [2453](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md) 的 $Z_p,C_i,f,r,L_p,B$ 和余旗。对于任意 $Z=(x,y,z)$ 且 $f_z(Z)\ne0$，把经过 $Z$ 的水平集 $f=f(Z)$ 在该点写为函数图，令
$$
 h_Z(u,v)=\sum_{j,k\ge0}h_{jk}(Z)u^jv^k,\qquad
              f(x+u,y+v,h_Z(u,v))=f(Z),\qquad h_{00}(Z)=z.
$$
只用到有限个项。定义二元多项式
$$
         R_Z(X,Y)=\sum_{j+k\le d}h_{jk}(Z)(X-x)^j(Y-y)^k .
$$
记 $R_p=R_{Z_p}$。目标有两条。一条是 $R_p$ 在每条余邻行的限制接近 $q_i$。另一条是把中心沿 $C_i$ 移动时，整个 $R_Z$ 在这个位置的变化率很小，包括所有横切这条行的系数。

对一面余旗，记 $Q(T)=q_i(x_p+T)-q_i(x_p)$。引入
$$
 \Phi(T,U)=L_p^{-1}f(x_p+T,y_p+s_iT,z_p+Q(T)+rU).
$$
到总次数 $d+2$ 的所有系数模至多 $B$，且 $|\Phi_U(0,0)|\ge1/B$，分别由 [2453 式 (2)、(3)](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md#s2) 得到。解
$$
               \Phi(T,U(T,V))=\Phi(0,V),\qquad U(0,0)=0.            \tag{1}
$$
则 $U$ 到总次数 $d+2$ 的所有系数模仍至多 $B$。

为看清次数的代价，把 $\Phi$ 截断到 $n=d+2$ 次，只影响更高项。用一个取定的上界 $B_0\ge 10(n+1)^3$ 同时控制原系数和线性系数的倒数。令 $a=\Phi_U(0,0)$。对 $|T|,|V|\le B_0^{-12}$，在 $|U|\le B_0^{-5}$ 上迭代
$$
                   U\longmapsto U-(\Phi(T,U)-\Phi(0,V))/a .
$$
右端对 $U$ 的导数模小于 $1/2$，且 $U=0$ 时右端模小于 $B_0^{-5}/2$。两者逐项取模即可，前者去掉常数后每项至少多一个半径因子。在复盘内一致收敛到解析解，柯西估计至多付 $B_0^{12n}$。形式解逐次唯一，故原式的各所需系数同样有界。

<a id="s2"></a>

## 2　用不同斜率合回偏导

由 (1) 在形式级数中有
$$
 h_{(x_p,y_p,z_p+rV)}(T,s_i T)=z_p+Q(T)+rU(T,V).                   \tag{2}
$$
这里 $U(0,V)=V$。先取 $V=0$，再对 $V$ 求导取零。第一次给出各方向的 $d+1$ 次系数至多 $rB$，低阶系数至多 $B$。第二次左右的 $r$ **直接约掉**，所以纵向改变中心时，方向系数的导数也只要 $B$。对每个次数 $l\le d+1$，取 $l+1$ 条分开的余邻行对斜率作插值。由此
$$
 \begin{split}
       |h_{jk}(Z_p)|&\le B \quad(j+k\le d),\\
       |h_{jk}(Z_p)|&\le rB\quad(j+k=d+1),\\
       |\partial_z h_{jk}(Z_p)|&\le B\quad(j+k\le d).
 \end{split}                                                       \tag{3}
$$
特别地 $\|R_p\|_{\rm coeff}\le B$，$R_p(x_p,y_p)=z_p$。在 (2) 截到 $d$ 次，换为原横坐标，再把过 $p$ 的平行线移到原行，得
$$
             \|R_p(X,s_iX+b_i)-q_i(X)\|_{\rm coeff}\le rB .        \tag{4}
$$
此处两条线的纵向误差至多 $\tau$，代价 $B\tau$ 可吸收。

<a id="s3"></a>

## 3　移动中心时的消去

在 $f_z\ne0$ 处置
$$
        A=\partial_x-(f_x/f_z)\partial_z,\qquad
        D_y=\partial_y-(f_y/f_z)\partial_z .
$$
这是沿固定水平面移动中心的两种求导。在同一张函数图内改变展开点，因此
$$
       A h_{jk}=(j+1)h_{j+1,k},\qquad D_y h_{jk}=(k+1)h_{j,k+1}.
$$
对 $R_Z$ 求导时，中心平移还会对 $(X-x)^j(Y-y)^k$ 求导。两组项逐项抵消，只留总次数 $d$ 的项，其系数来自 $d+1$ 阶。故在 $Z_p$，
$$
            \|(A+s_i D_y)R_Z\|_{\rm coeff}\le r B .
$$
真实速度 $(1,s_i,q_i'(x_p))$ 与该切向速度只差纵向的
$$
                q_i'(x_p)-h_{10}(Z_p)-s_i h_{01}(Z_p)=O(rB)
$$
一项，由 (2) 的一次系数得到。这时要乘的是 $\partial_z R_Z$，由 (3) 也只付 $B$。所以
$$
 \boxed{\quad\|(\partial_x+s_i\partial_y+q_i'(x_p)\partial_z)R_Z
                          |_{Z=Z_p}\|_{\rm coeff}\le r B .\quad}    \tag{5}
$$
单用隐函数定理的分母下界来估计最后这项会损失 $r^{-1}$ 乃至更大的因子。(2) 中对第二个输入的求导保住了它。
