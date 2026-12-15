module

public import EpsNetsAnalysis.BranchInscribed

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset


/-- 用基数的幂储存幅值、误差和严格裕量。 -/
structure Gauge where
  r : ℝ
  large : 4 ≤ r
  depth : ℕ

namespace Gauge

variable {G : Gauge} {a b c i j l : ℕ} {x y u v : ℝ}


def hi (G : Gauge) (a : ℕ) := G.r ^ a
def lo (G : Gauge) (a : ℕ) := (G.hi a)⁻¹
def δ (G : Gauge) := G.lo G.depth

theorem pos (G : Gauge) : 0 < G.r := by linarith [G.large]
theorem one (G : Gauge) : 1 ≤ G.r := by linarith [G.large]
theorem hp (G : Gauge) (a : ℕ) : 0 < G.hi a := pow_pos G.pos _
theorem lp (G : Gauge) (a : ℕ) : 0 < G.lo a := inv_pos.mpr (G.hp a)
theorem dp (G : Gauge) : 0 < G.δ := G.lp _
theorem h1 (G : Gauge) (a : ℕ) : 1 ≤ G.hi a := one_le_pow₀ G.one
theorem l1 (G : Gauge) (a : ℕ) : G.lo a ≤ 1 := inv_le_one_of_one_le₀ (G.h1 _)
theorem d1 (G : Gauge) : G.δ ≤ 1 := G.l1 _
theorem hm (G : Gauge) (h : a ≤ b) : G.hi a ≤ G.hi b :=
  pow_le_pow_right₀ G.one h
theorem lm (G : Gauge) (h : a ≤ b) : G.lo b ≤ G.lo a :=
  (inv_le_inv₀ (G.hp b) (G.hp a)).mpr (G.hm h)
theorem hs (G : Gauge) (a : ℕ) : G.hi (a+1) = G.hi a * G.r := pow_succ _ _
theorem ha (G : Gauge) (a b : ℕ) : G.hi (a+b) = G.hi a * G.hi b := pow_add _ _ _
theorem la (G : Gauge) (a b : ℕ) : G.lo (a+b) = G.lo a * G.lo b := by
  simp only [lo,ha,mul_inv]
@[simp] theorem hz (G : Gauge) : G.hi 0 = 1 := pow_zero _
@[simp] theorem ho (G : Gauge) : G.hi 1 = G.r := pow_one _
@[simp] theorem lz (G : Gauge) : G.lo 0 = 1 := by simp [lo]
theorem half_hi (G : Gauge) (a : ℕ) : 2*G.hi a ≤ G.hi (a+1) := by
  rw [hs,mul_comm]
  exact mul_le_mul_of_nonneg_left (by linarith [G.large]) (G.hp _).le
theorem half_lo (G : Gauge) (a : ℕ) : 2*G.lo (a+1) ≤ G.lo a := by
  rw [la,show G.lo 1 = (G.hi 1)⁻¹ from rfl,ho,mul_left_comm]
  have h : 2 * G.r⁻¹ ≤ 1 := by rw [← div_eq_mul_inv,div_le_iff₀ G.pos]; linarith [G.large]
  simpa [lo] using mul_le_mul_of_nonneg_left h (G.lp a).le

theorem cancel (G : Gauge) (i j : ℕ) : G.lo (i+j) * G.hi i = G.lo j := by
  rw [add_comm,la,mul_assoc,show G.lo i = (G.hi i)⁻¹ from rfl,inv_mul_cancel₀ (G.hp _).ne',mul_one]

theorem shift (h : a+b ≤ G.depth) : G.δ * G.hi a ≤ G.lo b :=
  (mul_le_mul_of_nonneg_right (G.lm h) (G.hp a).le).trans_eq (G.cancel a b)

theorem margin (h : a+b+1 ≤ G.depth) : 2*(G.δ * G.hi a) ≤ G.lo b :=
  (mul_le_mul_of_nonneg_left (shift (G:=G) (a:=a) (b:=b+1) (by omega))
    (by norm_num : (0:ℝ) ≤ 2)).trans (G.half_lo _)

def Up (G : Gauge) (x : ℝ) (a : ℕ) := |x| ≤ G.hi a
def Low (G : Gauge) (x : ℝ) (a : ℕ) := G.lo a ≤ |x|

theorem Up.more (h : G.Up x a) (l : a ≤ b) : G.Up x b := le_trans h (G.hm l)
theorem Low.more (h : G.Low x a) (l : a ≤ b) : G.Low x b := le_trans (G.lm l) h
theorem Low.nz (h : G.Low x a) : x ≠ 0 := abs_pos.mp ((G.lp _).trans_le h)

theorem Up.mul (h : G.Up x a) (g : G.Up y b) : G.Up (x*y) (a+b) := by
  rw [Up,abs_mul,ha]
  exact mul_le_mul h g (abs_nonneg _) (G.hp _).le

theorem Low.mul (h : G.Low x a) (g : G.Low y b) : G.Low (x*y) (a+b) := by
  rw [Low,abs_mul,la]
  exact mul_le_mul h g (G.lp _).le (abs_nonneg _)

theorem Low.inv (h : G.Low x a) : G.Up x⁻¹ a := by
  rw [Up,abs_inv,inv_le_comm₀ (abs_pos.mpr h.nz) (G.hp _)]
  exact h

theorem Low.of_pos (h : G.lo a ≤ x) : G.Low x a := h.trans (le_abs_self x)

theorem Up.neg (h : G.Up x a) : G.Up (-x) a := by simpa [Up] using h

theorem Up.add (h : G.Up x a) (g : G.Up y b) : G.Up (x+y) (max a b+1) := by
  refine (abs_add_le _ _).trans ((add_le_add (h.more (le_max_left a b))
    (g.more (le_max_right a b))).trans ?_)
  rw [← two_mul]
  exact G.half_hi _

theorem Up.sub (h : G.Up x a) (g : G.Up y b) : G.Up (x-y) (max a b+1) := by
  rw [sub_eq_add_neg]
  exact h.add g.neg

theorem Up.sq (h : G.Up x a) : G.Up (x^2) (a+a) := by
  rw [pow_two]
  exact h.mul h

theorem Up.div (h : G.Up x a) (g : G.Low y b) : G.Up (x/y) (a+b) := by
  rw [div_eq_mul_inv]
  exact h.mul g.inv

end Gauge

end
end EpsNets3D.Transversals.Treetop
