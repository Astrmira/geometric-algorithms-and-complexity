# 94　对角开关用于欧氏导航图

沿用 [64](64_kissing_navigation_blocks.md) 的记号。令 $\lambda_d=\log_2\kappa(d)$，$\kappa(d)$ 为吻数。用 [92](92_diagonal_switches.md) 的双格表替换原分量，得到
$$
 \begin{aligned}
   g_1(\mathbb R^d)&\ge d\lambda_d/12-O(d^{3/2}\log d),\\
   \liminf_{d\to\infty} g_1(\mathbb R^d)/d^2
          &\ge \log_2(4/3)/24=0.01729322\ldots,\\
   g_1(d;w)&\ge (1-o(1))(d/12)\min\{\lambda_d,\log_2 w\}.
 \end{aligned}
$$
第三行取 $\min(d,w)\to\infty$。在同一组恰好 $m$ 个整点上，单源、全图有向和全图无向的自然覆盖线性规划间隙都至少为
$$
            (1-o(1))\min\{d\lambda_d/12,\ (\log_2 m)/4\},
                \qquad \min(d,m)\to\infty .
$$
与 64 比，维数项由 $1/16$ 到 $1/12$，点数项由 $1/8$ 到 $1/4$。

## 需要替换的参数

* 64 第 2 节的 $t$ 取不小于 $\sqrt D$ 且与 $D-6$ 模三同余的最小整数。第 $\ell$ 块用 $3r_\ell+1$ 维，$b=\sum r_\ell=(D-6-t)/3$，仍尽量均分。每块的方向数上界 $q$、分份数参数 $H$ 及 (6)–(8) 原样可用。每个切空间里每张表占三个坐标。
* 取原来的 $k,n=2^k$，换用 92 的全部双格标签，每表 $m_0=kn/2$ 个。查询使用全部 $n$ 个横串，仍只把至少含 $a=b m_0/n=bk/2$ 个标签的查询作为实际目标。绕开已选标签时，每个未选标签被 $n$ 个查询合计接收两次，故没选过查询的编号下，未选标签仍少于 $na/2=bm_0/2$ 个。于是 (9)、(10) 不变，(11) 变为
$$
 \mathrm{OPT}/F\ \ge\
      \frac{bk}{4(1+H/L)(1+q/H)}
       \ \ge\ D\log_2 L_0/12-O(D^{3/2}\log D).
$$

## 覆盖关系

在 64 式 (12) 中取 $C=16^k$。沿用 92 的 $x,y,U,V$，写
$$
 X=x/C,\qquad A=U/C,\qquad h=16^{-i},\qquad g=C\,16^{-2i}.
$$
查询公共部分用 $(1,X,X^2)$，本分量的三个切向输入用 $(y,y^2,Xy)$。标签公共部分中乘 $\eta^2$ 的三个系数，及本分量的三个切向输入，换成
$$
 \big(2h^2-g^2 A^2-V^2+gAV,\quad 2g^2 A-gV,\quad -g^2\big),
              \qquad (2V-gA,-1,g).
$$
公共首坐标的 $-1$ 保留。读对份时内积除以 $B\eta^2$ 后为
$$
             2h^2-g^2(X-A)^2-(y-V)^2+g(X-A)(y-V).
$$
这正是 92 的符号判别取负再乘 $h^2$，绝对值至少 $1/(2C^2)$。

仍有 $|X|,|A|<1$，$|y|,|V|<2$，$g\le C$。公共系数为 $O(C^2)$，标签切向量为 $O(C)$，查询切向量为 $O(\sqrt D)$。错份时误差为 $O(\eta^2 C^2+\eta(C+D^6\sqrt D)+\eta^2 C\sqrt D)$，远小于 $\zeta^2$。其他方向判别仍有原来的余量。标签和查询的不同参数在圆整前至少相隔 $2^{-O(D)}$。同份同分量时由 $g$ 读出层，另两个一次项系数给 $(A,V)$ 的可逆线性方程，且这些数都是 $O(D)$ 位的二进有理数。故仍能得到 $O(D)$ 位整点。

## 取值范围

* $L_0=\kappa(d),\ D=d$ 得前两行。若 $\log_2 w\ge d^{2/3}$，取 $L_0=\min(\kappa(d),\lfloor w\rfloor)$，仍有 $W\le F\le w$。64 的分格和分份损失 $O(\sqrt d\log d)$，只需 $\log_2 L_0$ 比它高阶。
* 若 $\log_2 w<d^{2/3}$，用 $k=\lfloor\log_2 w\rfloor$，$b=(1-o(1))d/3$ 张双格表，保留至少含 $bk/2$ 个标签的查询。分数费用至多 $n$，整数费用至少 $bkn/4$。92 的点积表达只用 $3b+3$ 维，[40 引理 3](40_quadratic_euclidean_self_cover.md) 用分组保留两个最优值，额外 $O(\log(bkn))=o(d)$ 维可预先扣除。
* 给定 $m$，写 $T=\log_2 m$，仍取 $D=\min(d,\lceil4\sqrt T\rceil)$，改取 $L_0=2^{\lfloor\min(\lambda_D,3T/D)\rfloor}$。由 64 式 (5)，$D<d$ 时 $D\lambda_D>3T$。核心点数 $n_0\le M+L n^{b+1}$，故 $\log_2 n_0\le T-\Omega(D^{3/2}\log D)$。沿用 64 第 6 节的等范数源点复制和计费即得三种间隙，坐标 $O(\log m)$ 位。

[核验程序](../experiments/verify_diagonal_switches.py) 取 $D=14$，两个四维块，每块一张活跃表。对 36 个标签和 320 个查询，核对 106,256 项规定的严格覆盖关系。
