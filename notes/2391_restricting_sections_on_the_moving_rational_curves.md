# 2391　曲面上逐次限制截面，过大的维数只允许直线模型

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1541](1541_an_inverse_theorem_above_half_the_maximum_degree_for_infinitely_ruled_surfaces.md) · [2389](2389_weighted_directional_jets_force_full_curve_equations.md) · [2390](2390_a_simple_root_recovers_a_covering_family.md) · [有限核验](../experiments/handbook_20261223/directional_jets_curve_recovery_and_plane_models.py)

<a id="main"></a>

<a id="s1"></a>

## 1　移动曲线的自交数

取 [2390](2390_a_simple_root_recovers_a_covering_family.md#s3) 的曲面 $S$、曲线族 $\mathcal L$ 和 [2388](2388_recovering_lifted_columns_from_one_surface.md#s1) 的线性无关函数 $f_1,\ldots,f_r$。它们含有 $1,X,\ldots,X^d,U$。下面证明，若 $r>b_d$，则存在与 $S$ 双有理的平面，仿射坐标为 $X,Y$，且

* 曲线族的一般成员对应平面一般直线，坐标 $X$ 为原函数；
* $U=P_U(X,Y)$ 和 $Z=P_Z(X,Y)$ 是总次数至多 $d$ 的多项式。

这里的 $Y$ 暂时只在复函数域中定义。此节不对解消的复杂度作任何估计。

先取射影闭包，同时加进有理映射 $[f_1:\dots:f_r]$ 与 $X$ 到 $\mathbb P^{r-1},\mathbb P^1$ 的图像，取闭包并作[曲面解消](https://stacks.math.columbia.edu/tag/0BGP)，得到光滑射影曲面 $B$。记第一张映射的超平面拉回为 $L$，第二张态射为 $\pi$。有 $h^0(B,L)\ge r$。一般曲线从 $T$ 轴到 $B$ 的有理映射延拓到 $\mathbb P^1$，因为源为光滑曲线而靶射影。与 $\pi$ 的复合是恒等映射，故其像 $C$ 是截面，为光滑有理曲线。$L\cdot C=d$，因为全部坐标沿曲线是次数至多 $d$ 的多项式，其中有 $1,T^d$，齐次化以后没有公共零点。

如 [1541](1541_an_inverse_theorem_above_half_the_maximum_degree_for_infinitely_ruled_surfaces.md#english) 定理 1 的证明，在参数空间取稠密开集，严格变换构成平坦的积分曲线族，仍是 $h$ 维。也可在参数空间与 $B$ 的乘积中先闭包一般图像，再用一般平坦性，缩小到纤维正是上述截面的开集。不同成员由共同开集上的稠密迹区分。由 [Hilbert 概形的切空间公式](https://people.tamu.edu/~jml/strommeHilb.pdf#page=19) 和曲线的 Cartier 性，
$$
            2\le h\le h^0(C,\mathcal O_C(C))=\max(0,k+1),
                         \qquad k=C^2 .
$$
所以 $k\ge1$。同族一般成员数值等价，且覆盖稠密集。因此任何有效除子与 $C$ 的交数非负，换一个不落入该除子的成员即可。

<a id="s2"></a>

## 2　自交至少二时，每次少两个系数

沿固定一般成员 $C$ 逐次限制，得
$$
 h^0(B,L-jC)-h^0(B,L-(j+1)C)
                          \le h^0(C,(L-jC)|_C)=\max(0,d-jk+1).
$$
若 $jk>d$，则 $L-jC$ 与 $C$ 交数为负，已无非零截面。于是 $k\ge2$ 时
$$
         r\le h^0(B,L)\le\sum_{j=0}^{\lfloor d/k\rfloor}(d-jk+1)
              \le\sum_{j=0}^{\lfloor d/2\rfloor}(d-2j+1)=b_d.
$$
这恰好是 [2389](2389_weighted_directional_jets_force_full_curve_equations.md#s1) 消去的系数个数。由反设只余 $k=1$，相应地 $h=2$。

<a id="s3"></a>

## 3　直线模型中保留原横坐标

复述 [1541](1541_an_inverse_theorem_above_half_the_maximum_degree_for_infinitely_ruled_surfaces.md#english) 在此处的等号论证。余法正合列
$$
       0\longrightarrow \mathcal O_C(-C)
        \longrightarrow \Omega^1_B|_C
        \longrightarrow \Omega_C^1\longrightarrow 0
$$
的两端次数为 $-1,-2$。整体正则一形式在一般成员上限制为零，因覆盖稠密集而全为零。由 [Hodge 分解与对称性](https://www.math.stonybrook.edu/~lmarquand/beauville.pdf#page=6)，$H^1(B,\mathcal O_B)=0$。所以 $H^0(B,\mathcal O_B(C))$ 满射到 $H^0(C,\mathcal O_C(1))$，核由定义 $C$ 的截面张成。完备线性系 $|C|$ 维数二，无基点。对应态射 $B\to\mathbb P^2$ 的像是曲面且映射次数一，两者由 $C^2=1$ 得出。

一般成员与 $C$ 数值等价，因而在此态射下映到直线且次数一。不同一般成员映到不同直线，因为在双有理同构开集内能读回稠密迹。族维数为二，所以这些直线在对偶平面中稠密。

在该平面上把 $X$ 写成互素的等次齐次式之比。限制到一般直线后的映射次数等于该次数，一般直线避开有限基点。由截面性质，此次数为一。把分母定为无穷远线，补一份线性坐标，便得到仿射坐标 $X,Y$。一般直线的形式为 $Y=aX+b$。

最后 $U,Z$ 在此仿射平面上是有理式，限制到一般直线后是 $X$ 的次数至多 $d$ 的多项式。若约分后的分母非常数，一般直线会在仿射部分遇到分母的零点，且避开分子分母的公共零点，矛盾。故它们都是多项式。一般直线保持多项式的总次数，这就给出第 1 节的次数界。
