module

public import EpsNetsAnalysis.Transversals.Treetop.Magnitude

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend


def A (u v : ℝ) := 2*(2*u+v)/3
def C (u v : ℝ) := (3*u^2+2*u*v+v^2)/6
def sum (u v : ℝ) := u^2+4*u*v+v^2
def P (u v : ℝ) := 3*(u+v)/sum u v
def Q (u v : ℝ) := 6/sum u v
def wedge (x y z w : ℝ) := x*w-z*y
def solP (x y z w : ℝ) := (w-y)/wedge x y z w
def solQ (x y z w : ℝ) := (z-x)/wedge x y z w

structure Digit (H : Gauge) (u : ℝ) : Prop where
  one : 1 ≤ u
  tiny : |u-1| ≤ H.lo 39

theorem Digit.two (h : Digit H u) : u ≤ 2 := (sub_bound (a:=38) h.tiny).2
theorem Digit.pos (h : Digit H u) : 0 < u := zero_lt_one.trans_le h.one
theorem Digit.up (h : Digit H u) : H.Up u 1 :=
  up_pos h.pos.le (h.two.trans (by linarith [H.large]))
theorem Digit.unit (h : Digit H u) : (H.cut 39).Ap u 1 1 :=
  ⟨h.up,((H.cut 39).unit.more (by decide)),h.tiny.trans
    (le_mul_of_one_le_right (H.lp 39).le ((H.cut 39).h1 1))⟩

theorem sum_lo (hu : Digit H u) (hv : Digit H v) : 6 ≤ sum u v := by
  unfold sum
  nlinarith [hu.one,hv.one,mul_le_mul hu.one hv.one (by norm_num) hu.pos.le]

theorem sum_hi (hu : Digit H u) (hv : Digit H v) : sum u v ≤ 24 := by
  unfold sum
  nlinarith [hu.one,hv.one,hu.two,hv.two,mul_le_mul hu.two hv.two hv.pos.le (by norm_num)]

theorem sum_pos (hu : Digit H u) (hv : Digit H v) : 0 < sum u v :=
  (by norm_num : (0:ℝ) < 6).trans_le (sum_lo hu hv)

theorem wedge_eq (u v : ℝ) :
    wedge (A u v) (C u v) (A v u) (C v u) = (v-u)*sum u v/9 := by
  unfold wedge A C sum
  ring

theorem wedge_low (hu : Digit H u) (hv : Digit H v) (d : H.Low (v-u) 40) :
    H.Low (wedge (A u v) (C u v) (A v u) (C v u)) 41 := by
  rw [Low,wedge_eq,abs_div,abs_mul,abs_of_pos (sum_pos hu hv),abs_of_pos (by norm_num : (0:ℝ)<9)]
  have h := mul_le_mul d (sum_lo hu hv) (by norm_num) (abs_nonneg _)
  linarith only [h,H.half_lo 40,(H.lp 40)]

theorem sol_eq (hu : Digit H u) (hv : Digit H v) (d : H.Low (v-u) 40) :
    solP (A u v) (C u v) (A v u) (C v u) = P u v ∧
    solQ (A u v) (C u v) (A v u) (C v u) = Q u v := by
  have g := (sum_pos hu hv).ne'
  have m := d.nz
  rw [solP,solQ,wedge_eq,P,Q]
  constructor <;> field_simp <;> simp only [C,A] <;> ring

theorem solve (e : wedge x y z w ≠ 0) :
    solP x y z w * x - solQ x y z w * y = 1 ∧
    solP x y z w * z - solQ x y z w * w = 1 := by
  unfold solP solQ
  constructor <;> field_simp <;> unfold wedge <;> ring

theorem third_eq (hu : Digit H u) (hv : Digit H v) (w : ℝ) :
    1-P u v*A u w+Q u v*C u w = (w-v)^2/sum u v := by
  have h := (sum_pos hu hv).ne'
  unfold P Q
  field_simp
  unfold A C sum
  ring

theorem third_low (hu : Digit H u) (hv : Digit H v) (d : H.Low (w-v) 40) :
    H.lo 83 ≤ 1-P u v*A u w+Q u v*C u w := by
  rw [third_eq hu hv,le_div_iff₀ (sum_pos hu hv)]
  have b := mul_le_mul_of_nonneg_left (sum_hi hu hv) (H.lp 83).le
  linarith only [b,H.l_add 80,H.l_add 81,H.l_add 82,low_square d,H.lp 83]

end Bend

end
end EpsNets3D.Transversals.Treetop
