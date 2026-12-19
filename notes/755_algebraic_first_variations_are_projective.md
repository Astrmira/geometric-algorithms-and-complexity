# 755　代数依赖的一阶变化都来自平面射影变换

2026-12-19 · [English proof](#english) · [关联上的域](754_a_field_of_incidence_values_with_at_most_four_independent_coordinates.md#field) · [原微分矩阵](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#main) · [超越的情形](756_a_nonprojective_variation_cannot_concentrate_on_a_hypersurface.md#main)

<a id="main"></a>

## 1　一阶变化给出两侧仿射的值

用 754 的假设、$K,K'$ 和量级约定。另给 $y_u,b_i$ 使
$$
                    y_u-s_i x_u-b_i\simeq 0                         \tag{1}
$$
在全部关联上一致成立，$\simeq$ 表示差可忽略。给点的变化 $X_u,Y_u$ 与行的变化 $a_i,c_i$，均以 $A^{O(1)}$ 为界，满足
$$
                   f_{ui}=Y_u-s_i X_u\simeq a_i x_u+c_i.           \tag{2}
$$
以下 $x,y,s,f$ 表示它们在 $K'$ 中的值，$s$ 是行的斜率。四个值都沿两侧仿射。

**引理 1。** $x,y,s$ 在 $K$ 上代数独立。

**证明。** 若多项式关系成立，由 754 引理 2 在全表成立。先沿每束对 $s$ 插值，所有系数都在标号上取可忽略值。若得到非零的 $P(x,y)$，选总次数最低者。沿行代入 $y=s_i x+b_i$ 后所有系数可忽略，求导得 $P_x+sP_y=0$。沿每束再插值，则 $P_x,P_y$ 都在全表取可忽略值。特征为零，违反次数极小。非零常数显然不行。$\square$

<a id="differentiate"></a>

## 2　只对固定次数的恒等式求导

**定理 2。** 若 $f$ 在 $K(x,y,s)$ 上代数，则有八个 $K$ 中的常数使点的变化在全部标号上一致满足
$$
 \begin{aligned}
       X&\simeq u_0+u_1 x+u_2 y+x(\lambda x+\mu y),\\
       Y&\simeq v_0+v_1 x+v_2 y+y(\lambda x+\mu y).                  \tag{3}
 \end{aligned}
$$
行的变化由 $Y-sX$ 代入 $y=sx+b$ 之后的线性项与常数项给出，也精确到一致可忽略的误差。这是平面射影变换在恒等处的八个方向。的确，在两坐标的分子上加参数乘各自的仿射部分，在共同分母一上减参数乘 $\lambda x+\mu y$，求导即得。

在特征零的代数扩张上，基域导子 $\delta$ 唯一延拓。对代数元 $z$ 的极小多项式 $P$，必须有 $\delta z=-(\delta P)(z)/P'(z)$，其中 $\delta P$ 只动系数。这样定义会消去关系 $P(z)$，故先在多项式商环，再按分式法则即得。可交换的偏导延拓后仍可交换，因为交换子在基域上为零。还要用一个常数判据。若代数扩张中的元素被某些偏导消去，则它的首一极小多项式系数也被这些偏导消去，对关系求导后得到次数更小的多项式即可。在有理函数域里这等于不依赖这些变量。若全部偏导都消去该元素，它代数于 $K$，因 $K$ 实闭、$K'$ 有序，它属于 $K$。

在 $K(x,y,s)$ 上写
$$
                    D=\partial_x+s\partial_y,\qquad E=\partial_s .
$$
有
$$
                         D^2f=E^2f=0.                               \tag{4}
$$
具体地，将 $f$ 的极小关系清分母写成 $P(x,y,s,f)=0$，$P_f\ne0$。按 754 引理 2 它在全表可忽略。沿行插值，在任一关联处平移参数 $t$，得到 $K'[t]$ 中的恒等式
$$
                 P(x+t,y+st,s,f+a t)=0 ,
$$
其中 $a$ 是本行的 $a_i$ 在 $K'$ 中的值。因为沿行代入给定的多项式的系数都可忽略，且平移量及所有坐标至多 $A^{O(1)}$，故该式对每个系数成立。一次项给 $Df=a$。比较二次项与形式求两次 $D$ 所得等式，差项只有 $P_f D^2 f$。沿束用 $(x,y,s+t,f-Xt)$ 同理得到 $Ef=-X,\ E^2 f=0$。全程仅对多项式恒等式求导，没有对逐表的微小误差求导。

<a id="solve"></a>

## 3　解两个二阶等式

令 $v=f-sEf,\ u=-Ef$，则 $f=v-su$。由 (4)，$u,v$ 被 $E$ 消去，故代数于 $K(x,y)$，$s$ 在它们上仍超越。展开 $D^2 f$ 并比较 $s$ 的幂得
$$
       v_{xx}=0,\qquad 2v_{xy}=u_{xx},\qquad
       v_{yy}=2u_{xy},\qquad u_{yy}=0 .                             \tag{5}
$$
两中式再求导得 $u_{xxx}=v_{yyy}=0$ 及
$2v_{xyy}=u_{xxy},\ v_{xyy}=2u_{xxy}$。故所有三阶偏导为零。由常数判据，二阶偏导都是 $K$ 中的常数。扣掉相应二次项后对一阶、零阶重复，得到次数至多二的多项式。由 (5) 二次部分正好为 (3) 的形式。

最后 $f-(v-su)$ 是 754 引理 2 适用的多项式，在全部关联上可忽略。沿束比较关于 $s$ 的系数得到 $X\simeq u,\ Y\simeq v$，沿行得到相应的 $a_i,c_i$。反向将 (3) 代入即可。$\square$

八个方向在全表模可忽略量后线性无关，由引理 1 比较 $v-su$ 的系数即可。

<a id="english"></a>

## English proof

Use the setting of 754. Suppose the incidence relations (1) and the first variation relations (2) hold to uniformly negligible error, with all coordinates bounded by $A^{O(1)}$. The four elements $x,y,s,f$ of $K'$ are affine on both sides.

First, $x,y,s$ are algebraically independent over $K$. Any polynomial identity holds uniformly by Lemma 2 of 754. Interpolating in $s$ on pencils makes the coefficients vanish on the labels. If $P(x,y)$ is a nonzero relation of smallest total degree, substituting $y=s_i x+b_i$ on rows gives negligible coefficients. Differentiation yields $P_x+sP_y=0$. Interpolating again on pencils gives $P_x=P_y=0$ on the table. This contradicts minimality in characteristic zero.

Suppose now that $f$ is algebraic over $K(x,y,s)$. We show that the point motion agrees uniformly up to negligible errors with (3), and that the row motion is given by the linear and constant coefficients of $Y-sX$ after $y=sx+b$. These are the eight infinitesimal projective motions, obtained by adding the corresponding affine perturbations in the numerators and using a common denominator $1-t(\lambda x+\mu y)$ at $t=0$.

In characteristic zero a derivation $\delta$ extends uniquely over algebraic elements. For a minimal polynomial $P$ of $z$, set $\delta z=-(\delta P)(z)/P'(z)$ where only the coefficients are differentiated in $\delta P$. This kills the defining relation, giving the extension by passage to the quotient and the fraction rule. Commuting partials still commute since their commutator vanishes on the base. If an algebraic element is killed by certain partials, so are the coefficients of its monic minimal polynomial, by differentiation and minimality. In a rational function field the coefficients therefore omit those variables. If all partials vanish the element is algebraic over $K$, hence belongs to $K$ since $K$ is real closed and $K'$ is ordered.

Set $D=\partial_x+s\partial_y,E=\partial_s$. Clear denominators in a minimal relation $P(x,y,s,f)=0$ with $P_f\ne0$. By 754 it holds to negligible error everywhere and its row restrictions have negligible coefficients. Translating the row parameter to the incident label thus gives in $K'[t]$
$$
                  P(x+t,y+st,s,f+a t)=0 ,
$$
where $a$ represents $a_i$. The first derivative gives $Df=a$. The second derivative differs from applying $D$ twice to the relation only by $P_f D^2 f$, proving $D^2 f=0$. On a pencil substitute $(x,y,s+t,f-Xt)$ to obtain $Ef=-X$ and $E^2 f=0$. Only bounded-degree polynomial identities have been differentiated.

Write $v=f-sEf,u=-Ef$. Both are killed by $E$, so they are algebraic over $K(x,y)$ and $s$ remains transcendental over them. From $D^2(v-su)=0$ we get (5). Differentiating the two middle equations gives $u_{xxx}=v_{yyy}=0$ and $2v_{xyy}=u_{xxy},v_{xyy}=2u_{xxy}$. All third partials vanish. The second partials are in $K$. After subtracting the quadratic terms, apply the same argument to first and zeroth derivatives. Thus $u,v$ are quadratic polynomials of exactly the form allowed by (3). The polynomial identity $f=v-su$ is now uniform by 754. Comparing coefficients on pencils yields $X\simeq u,Y\simeq v$ everywhere, and comparison on rows gives $a_i,c_i$. Direct substitution proves the converse. Independence of the eight directions follows by comparing coefficients of $v-su$ using independence of $x,y,s$. $\square$
