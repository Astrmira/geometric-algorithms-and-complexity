# 115　任意三维半空间的强网至多 $5.99/\varepsilon$

令 $q=\varepsilon$。允许任意有限加权样本，最小命中数为 $K$。有
$$
                          \boxed{qK<5.99}.
$$
因此不限制整数最优值时，三维半空间命中线性规划的间隙也至多 $5.99$。[113](113_disk_records.md) 对凸位置给出 $5.952$，[114](114_navigation_records.md) 对 $K\le12$ 给出 $4.90$。

先处理 $q\ge49/120$。若 $K\ge12$，在 114 式 (1) 取 $q=49/120$。乘以 $12/K$，将末项以外的非负费用再放回原值，就得到同一个式子两处 $K$ 都换成 12 的必要条件。该式已被 114 的末行证书排除。剩下 $K<12$ 直接用 114。

## 1. 泊松抽样

以下 $q\le49/120$。仍只需检查每种重迹的一个严格测试，按 [63](63_halfspace_sampling_gap.md) 摊平原分布。沿用 113、114 的记号，令样本数服从均值 $s$ 的泊松分布，凸包顶点数的期望为 $H(s)$，下一抽有用的概率为 $U(s)$。$\nu$ 是三点平面两侧质量的两个分布之和，记 $\beta_s$ 为 [69 式 (8)](69_anchor_moment_halfspaces.md) 的 $\beta_{t,X}$ 对 $X$ 和泊松抽数 $t$ 取平均。

* 113 式 (2) 的 $\beta_s\ge U(s)(q-v)_+\,dv$ 仍成立。固定 $t=1,2,3$ 时锚点证明照常，正样本数至少三，故总点数至少四，分隔计数有效。式 (8) 中 $t=1$ 时删去带 $t(t-1)$ 的项。零抽时只保留 $\alpha$ 的第一项，所得 $\beta$ 密度为 $2(1-v)$，足够上界。
* 由凸包维面数和三点条件化，
$$
           H(s)=2-(2+s)e^{-s}+\frac{s^3}{12}\int e^{-sx}d\nu(x).
$$
  零、一点的修正已计入，三点时按双面三角形计。114 的初始删点论证对不足四个样本也适用。用 $\mathbb E[tH_{t-1}]=sH(s)$ 和 $\mathbb E[t H_t]=sH(s)+sH'(s)$，再收下后续有用点，得
$$
            K\le H(s)-\frac{sH'(s)}4+\frac s4 U(s)
                                        +\int_s^\infty U(l)\,dl.      \tag{1}
$$
  最后一项也可逐项积分，$\int_s^\infty e^{-l}l^t/t!\,dl=\Pr(\operatorname{Pois}(s)\le t)$。

## 2. 统一尺度的核

令 $z=x/q$，定义 $dM(z)=d\nu(x)/(12q^2)$，即按该比例推前。取 $[0,1]$ 上的非负连续函数 $f$，零延拓，满足 $\int(1-v)f(v)dv=1$。定义
$$
   F(z)=\int_0^z f(v)dv,\qquad G(z)=\int_0^z vf(v)dv,\qquad
   A_f(z)=zf(z)+2F(z),\quad B_f(z)=2zF(z)-G(z).
$$
用 $f(v/q)$ 测试 $\beta_{l/q}$ 的不等式并除以 $q^2$，得到
$$
 U(l/q)\le q C_f(l)+\int L_f(l,z)\,dM(z),\quad
 \begin{cases}
 C_f(l)=\dfrac2l\int f(v)(v+2/l)e^{-lv}dv,\\
 L_f(l,z)=e^{-lz}(l A_f(z)+l^2 B_f(z)).
 \end{cases}                                                         \tag{2}
$$
核对泊松平均。均值为 $s$ 时，$\alpha$ 与 $X$ 无关项的平均密度为 $2(e^{-sv}-e^{-s})/s$，换成 $\beta$ 后至多为 $2e^{-sv}(v+2/s)/s$。其余项对每个 $x$ 分别由 $t(1-x)^{t-1}$ 和 $t(t-1)(1-x)^{t-2}$ 得到 $s e^{-sx}$ 和 $s^2e^{-sx}$，再由 $\beta=v\alpha+2\alpha([v,1])\,dv$ 即得。

取 $c=6.4,\ d=7.6$，在 (1) 取 $s=c/q$，乘 $q$。初始点的 $U$ 用 $f_0$，后续在 $[c,d]$ 用 $f_1$，再用 $f_2$。于是
$$
 \begin{aligned}
 qK&\le (2+C_*)q+\int W(z)dM(z),\\
 C_*&=\tfrac c4 C_{f_0}(c)+\int_c^d C_{f_1}(l)dl+\int_d^\infty C_{f_2}(l)dl,\\
 W(z)&=\tfrac{c^3}4(1+cz)e^{-cz}+\tfrac c4 L_{f_0}(c,z)
                  +\int_c^d L_{f_1}(l,z)dl+\int_d^\infty L_{f_2}(l,z)dl .
 \end{aligned}                                                       \tag{3}
$$

## 3. 四个有理数界

用面积一、中心 $i/40$、底宽 $2/40$ 的帐篷 $g_i$。每行从所给首下标开始，用整数权重除以本行总和，对 $g_i/(1-i/40)$ 取加权平均。

| 函数 | 首下标 | 权重 |
|---|---:|---|
| $f_0$ | 25 | 393, 874, 1259, 1565, 1808, 2000, 2101 |
| $f_1$ | 31 | 75, 4262, 4374, 1290 |
| $f_2$ | 34 | 4133, 5867 |

令 $r_0=60/49$。[有理数核验](../experiments/verify_poisson_records.py) 给出一个非增上界 $\widehat W\ge W$，满足
$$
 C_*<0.05,\qquad \int_0^\infty z\widehat W(z)dz<5.99,\qquad
 \int_0^{r_0} z^2\widehat W(z)dz>2.87,\qquad
                 \tfrac23 r_0^3\widehat W(r_0)<0.76 .                \tag{4}
$$
注意第三项是对所用**上界函数本身**的积分下界。

* $C_*$ 逐个帐篷把 $v$ 取为左端 $v_0$，因 $(v+2/l)e^{-lv}$ 递减。后两项分别从 $c,d$ 积到无穷，指数项以外的因子取起点。正指数的 31 次 Taylor 和取倒数给上界。
* $[0,5]$ 每步 $1/6400$。每格用两端最大 $f$、右端 $z,F,B_f$ 上界 $A_f,B_f$，因 $B_f'=2F+zf\ge0$。式 (3) 第一项与各系数的非负指数积分取左端。尾积分中 $A_f,B_f$ 的系数分别为
$$
     e^{-lz}(l/z+1/z^2),\qquad
     e^{-lz}(l^2/z+2l/z^2+2/z^3).
$$
  有限积分用两尾相减。靠近零时各 $f$ 都为零，直接略过。指数值以步长上的四、五次交错级数向外估算，每步向外取到 $10^{-24}$。逐格总界向上取到 $10^{-12}$ 再取向右最大值。
* $z\ge5$ 用末格值乘 $e^{-5(z-5)}$，因各正项至多一次式乘 $e^{-lz}$，$l\ge6.4$，且 $B_f(z)=2zF(1)-G(1)$ 的对数导数至多 $1/(z-1)$。同理 $z\ge r_0$ 时 $z^3 W(z)$ 递减。后一处直接用 $G(1)\le F(1)$，故 $B_f$ 的对数导数至多 $1/(z-1/2)$，与 $3/z$ 的和小于 $6.4$。

## 4. 合并两侧

令 $r=1/(2q)\ge r_0$。小侧对应的 $M$ 在 $[0,z]$ 上的质量至多 $z^2/2-qz^3/3$，$0\le z\le r$，用 69 式 (11) 的累积浅面界；在右端为等号。于是小侧积分至多
$$
              \int_0^r(z-qz^2)\widehat W(z)dz<5.99-2.87q.
$$
大侧总质量为 $1/(12q^2)$，其自变量至少为 $r$，故积分至多
$$
                W(r)/(12q^2)\le q\cdot\tfrac23r_0^3\widehat W(r_0)<0.76q.
$$
在两侧等大时各计一个方向。代回 (3) 得 $qK<5.99-0.06q$。

~~~sh
python -B experiments/verify_halfspace_records.py
python -B experiments/verify_poisson_records.py
~~~
