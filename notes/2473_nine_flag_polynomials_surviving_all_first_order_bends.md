# 2473　十五维旗标多项式中，恰好九维避开所有一阶弯曲

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) · [2471](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md) · [2472](2472_three_internal_height_bands_for_a_quadratic_drawing.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　沿一条直线作微扰

固定 [2472 第 3 节](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s3) 的 $F,A$。用 [1832 式 (1)](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) 的空间 $\mathcal H_{2,1}$，写作
$$
     H(X,Y,S)=C(X,Y)+S B(X,Y)
         =P(X,Y)+S Q(X,Y)+(Y-SX)T(X,Y),
$$
其中 $P,Q$ 总次数至多二，$T$ 是二次齐次式，维数合计十五。这里用 $B$ 作多项式名称。相应的点速度是
$$
                \alpha=-B/A,\qquad \delta=C+F_X\alpha .             \tag{1}
$$
因而 $\delta-(F_X+S F_Y)\alpha=H$。

在直线 $Y=L(X)=sX+b$ 上记 $a(X)=A(X,L(X))$，先假定 $a\not\equiv0$。将 $F(X,L)$ 改为 $F(X,L)+\epsilon D(X)$，$\deg D\le2$。在原分支上，$Y$ 的一阶改变量为 $D/a$，切向 $S$ 的一阶改变量为 $(D/a)'$。故读数的一阶项为
$$
       \mathcal L(H,D)= H_Y(X,L,s)D/a+B(X,L)(D/a)' .                 \tag{2}
$$
用 $\Pi_j$ 表示一元次数至多 $j$ 的空间。要检验 (2) 是否属于 $\Pi_2$，取 $\Pi_5$ 中的外积
$$
      \Phi(H,D)= a^2\wedge Xa^2\wedge X^2a^2
              \wedge\big((aH_Y-a'B)D+a B D'\big).                  \tag{3}
$$
这里所有二元、三元式都在 $(X,L,s)$ 上取值。外积系数是 $s,b,u,v,w$ 的固定次数多项式。若 $D=a l$ 且 $l$ 为仿射式，则 (2) 只是将 $L$ 朝 $l$ 改动时 $H(X,L,s)$ 的导数，恒属 $\Pi_2$。所以 (3) 在 $D$ 上只看一维的商 $\Pi_2/a\Pi_1$。

<a id="s2"></a>

## 2　七个自然运动和两个额外方向

把 [2471 式 (3)](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 写成
$$
      \alpha=f(X),\qquad \delta=g(X)+(c+2 f_2 X)F .
$$
用 $B=-A\alpha,\ C=\delta-F_X\alpha$，得到七个方向。再对任意一次以下的 $l=l_0+l_1X$ 取
$$
        \alpha=lY,\qquad
        \delta=\frac{3u l_1+v l_0}{2}Y^2
                                  +2l_1(vX+wY)Y^2 .                \tag{4}
$$
这九个方向都给出第 1 节的 $H$。例如 (4) 给出的 $T=l_1Y(vX+2wY)$，自然运动给出的 $T=f_2 X(vX+2wY)$。它们线性无关，先看 $\alpha$，再看 $\delta$ 即知。

七个自然运动在任意曲线上只要 $F(X,Y)=q(X)$ 是二次以下，就给二次以下读数。对 (4)，直接代入 (2) 得到
$$
                   (3l_1L-s l)D-l L D' .                            \tag{5}
$$
其三次项抵消。故这九维都使 (3) 对所有 $s,b,D$ 恒零。

<a id="s3"></a>

## 3　从极点再数一次

若 $A$ 不是常数，一般的 $L$ 上 $a$ 恰有一个简单零点 $X_0$。在 (2) 取 $D=1$。由二阶极点与一阶极点的系数依次为零，得到
$$
                B=0,\qquad C_Y-B_X=0\qquad\text{在 }A=0\text{ 上}. \tag{6}
$$
确实 $H_Y-(\partial_X+s\partial_Y)B=C_Y-B_X$，而这些交点遍及 $A=0$。

若 $w\ne0$，第一项给四个独立条件。线上以 $X$ 为参数，$Q$ 给足二次以下的全部系数，$-XT$ 另给三次项。第二项仅用 $P_Y$ 就再给两个独立条件。若 $w=0$，则 $A=0$ 是竖线 $X=X_0$。第一项用 $Q$ 给三个条件，第二项用 $P_Y$ 再给两个。还可取 $T=Y^2,\ Q=X_0Y^2,\ P=0$，保持第一项为零而第二项出现 $4Y^2$。合计至少六个。

若 $A$ 为非零常数，在 (2) 用 $D=X^2$。乘回 $a$ 后四次项为 $-T(1,s)$，故 $T=0$。此时三次项为
$$
       (P_2)_Y(1,s)+s(Q_2)_Y(1,s)+2Q_2(1,s),
$$
下标二表示二次齐次部分。单取 $Q_2=X^2,XY,Y^2$ 就给出三个独立条件。故此时也至少有六个条件。与第 2 节合并，公共核维数恰为九。

<a id="s4"></a>

## 4　不用区分接近常数的情形

取 (3) 在 $D=1,X,X^2$ 时的全部 $s,b$ 系数，作为 $H$ 的线性映射。由上文它在整个单位球面 $u^2+v^2+w^2=1$ 上恒为秩六。故限制在九维核的正交补上，最小奇异值有一致的正下界。第 2 节的九个参数到核的映射也有一致有界的逆。这两项都来自固定维矩阵的连续性与紧性。
