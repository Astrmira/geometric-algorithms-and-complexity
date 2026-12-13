module

public import EpsNetsAnalysis.TwoB.Goal

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset


abbrev Pt := ℝ × ℝ

def pairSq (u : Pt) := u.1^2 + u.2^2
def dot (u v : Pt) := u.1*v.1 + u.2*v.2
def quad (A B : ℝ) (u : Pt) := A*u.1^2+B*u.2^2
def skew (u v : Pt) := u.1*v.2-u.2*v.1

/-- 大椭圆相对小椭圆的归一坐标，二次部分两个系数相差至多四倍。 -/
structure Narrow (A B M : ℝ) : Prop where
  pos : 0 < M
  small : M ≤ 1/10000
  a : M ≤ 4*A
  b : M ≤ 4*B
  hi_a : A ≤ M
  hi_b : B ≤ M

variable {A B M S T r s t w : ℝ} {u v f g : Pt}

theorem abs_coords (h : pairSq u ≤ 1) : |u.1| ≤ 1 ∧ |u.2| ≤ 1 := by
  unfold pairSq at h
  constructor <;> apply abs_le.mpr <;> constructor <;>
    nlinarith [sq_nonneg u.1,sq_nonneg u.2]

theorem Narrow.hi (a : Narrow A B M) (h : pairSq u = 1) : quad A B u ≤ M := by
  unfold quad
  unfold pairSq at h
  linarith only [mul_le_mul_of_nonneg_right a.hi_a (sq_nonneg u.1),
    mul_le_mul_of_nonneg_right a.hi_b (sq_nonneg u.2),congrArg (M*·) h]

theorem Narrow.lo (a : Narrow A B M) (h : pairSq u = 1) : M ≤ 4*quad A B u := by
  unfold quad
  unfold pairSq at h
  linarith only [mul_le_mul_of_nonneg_right a.a (sq_nonneg u.1),
    mul_le_mul_of_nonneg_right a.b (sq_nonneg u.2),congrArg (M*·) h]

theorem mul_bound {a b C : ℝ} (x : |a| ≤ C) (y : |b| ≤ 1) : |a*b| ≤ C := by
  rw [abs_mul]
  exact (mul_le_of_le_one_right (abs_nonneg _) y).trans x

theorem dot_bound (a : |f.1| ≤ 2) (b : |f.2| ≤ 2) (h : pairSq u = 1) :
    |dot f u| ≤ 4 := by
  obtain ⟨l,r⟩ := abs_coords h.le
  exact (abs_add_le _ _).trans ((add_le_add (mul_bound a l) (mul_bound b r)).trans (by norm_num))

theorem Narrow.gap (a : Narrow A B M) (x : pairSq u = 1) (y : pairSq v = 1) :
    quad A B u - quad A B v ≤ 2*M*|skew u v| := by
  have p : |A-B| ≤ M := abs_le.mpr (by
    constructor <;> linarith only [a.a,a.b,a.hi_a,a.hi_b,a.pos])
  obtain ⟨h,k⟩ := abs_coords x.le
  obtain ⟨l,r⟩ := abs_coords y.le
  have q : |u.1*v.2+u.2*v.1| ≤ 2 :=
    (abs_add_le _ _).trans ((add_le_add (mul_bound h r) (mul_bound k l)).trans (by norm_num))
  have e : quad A B u - quad A B v = (A-B)*(u.1*v.2+u.2*v.1)*skew u v := by
    unfold quad skew
    unfold pairSq at x y
    linear_combination (B+(A-B)*v.1^2)*x - (B+(A-B)*u.1^2)*y
  rw [e]
  apply (le_abs_self _).trans
  rw [abs_mul,abs_mul]
  have z := mul_le_mul p q (abs_nonneg _) a.pos.le
  rw [mul_comm 2]
  exact mul_le_mul_of_nonneg_right z (abs_nonneg _)

private theorem recover {x a b y z p q : ℝ} (gap : 0 < p) (u : p ≤ 2*M*|q|)
    (i : |a| ≤ 20*r) (j : |b| ≤ 20*s) (l : |y| ≤ 1) (n : |z| ≤ 1)
    (e : x*q = a*y - b*z) (rs : p = r+s) : |x| ≤ 40*M := by
  have q0 : q ≠ 0 := by
    rintro rfl
    simp at u
    exact gap.not_ge u
  apply le_of_mul_le_mul_right _ (abs_pos.mpr q0)
  rw [← abs_mul,e]
  have d := (abs_sub _ _).trans (add_le_add (mul_bound i l) (mul_bound j n))
  linarith only [d,u,rs]

/-- 方向逼近平行时，二次项之差也同时趋零，除掉行列式不会损失一致常数。 -/
theorem Narrow.recover_both (a : Narrow A B M) (x : pairSq u = 1) (y : pairSq v = 1)
    (dif : quad A B v < quad A B u)
    (i : |dot f u| ≤ 20*(quad A B u - S)) (j : |dot f v| ≤ 20*(S - quad A B v)) :
    |f.1| ≤ 40*M ∧ |f.2| ≤ 40*M := by
  obtain ⟨h,k⟩ := abs_coords x.le
  obtain ⟨l,r⟩ := abs_coords y.le
  have e := a.gap x y
  constructor
  · apply recover (sub_pos.mpr dif) e i j r k _ (by ring)
    unfold dot skew
    ring
  · apply recover (sub_pos.mpr dif) e j i h l _ (by ring)
    unfold dot skew
    ring

end
end EpsNets3D.TwoB.Upper
