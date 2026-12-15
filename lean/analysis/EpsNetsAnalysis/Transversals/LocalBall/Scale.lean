module

public import EpsNetsAnalysis.Transversals.LocalBall.Param

@[expose] public section

namespace EpsNets3D.Transversals.LocalBall
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n : ℕ} {x y t u a b g : ℝ}

structure Tiny (t : ℝ) : Prop where
  pos : 0 < t
  small : t ≤ 1/1024

theorem Tiny.le (h : Tiny t) : t ≤ 1 := by linarith [h.small]

theorem Tiny.down (h : Tiny t) (w : n ≤ m) : t^m ≤ t^n :=
  pow_le_pow_of_le_one h.pos.le h.le w

theorem Tiny.step (h : Tiny t) (w : n < m) : t^m ≤ t^n/1024 := by
  have v := h.down (Nat.succ_le_of_lt w)
  rw [pow_succ] at v
  linarith [mul_le_mul_of_nonneg_left h.small (pow_nonneg h.pos.le n)]

theorem Tiny.unit (h : Tiny t) (m : ℕ) : t^m ≤ 1 := by
  simpa using h.down (Nat.zero_le m)

theorem Tiny.low (h : Tiny t) (w : 0 < m) : t^m ≤ t := by
  simpa using h.down w

theorem scaled (h : Tiny t) (n : ℕ) (v : |x| ≤ y) : |t^n*x| ≤ t^n*y := by
  rw [abs_mul,abs_of_nonneg (pow_nonneg h.pos.le _)]
  exact mul_le_mul_of_nonneg_left v (pow_nonneg h.pos.le _)

theorem scaled_one (h : Tiny t) (n : ℕ) (v : |x| ≤ 1) : |t^n*x| ≤ t^n := by
  simpa using scaled h n v

theorem sq_one (v : |x| ≤ 1) : |x^2| ≤ 1 := by
  simpa [abs_of_nonneg (sq_nonneg x)] using within v

def K (t : ℝ) (p : Row) := (t^9*p.z-p.g^2)/2

def D (t : ℝ) (q : Col) := q.v^2/4+t^16*q.b^2/4-t^9*q.w

def delta (t : ℝ) (q : Col) := 4*t^6*q.y^2+t^38*D t q

def C (t : ℝ) (q : Col) := √(1 - delta t q)

variable (p : Row) (q : Col)

theorem smallK (h : Tiny t) : |K t p| ≤ 1 := by
  unfold K
  rw [abs_le]
  constructor <;> linarith [abs_le.mp (scaled_one h 9 p.bz),h.unit 9,abs_le.mp (sq_one p.bg)]

theorem smallD (h : Tiny t) : |D t q| ≤ 2 := by
  unfold D
  rw [abs_le]
  constructor <;> linarith [abs_le.mp (scaled_one h 9 q.bw),h.unit 9,
    abs_le.mp (sq_one q.bv),abs_le.mp (scaled_one h 16 (sq_one q.bb)),h.unit 16]

theorem smallDelta (h : Tiny t) : |delta t q| ≤ 6*t^6 := by
  unfold delta
  rw [abs_le]
  constructor <;> linarith only [abs_le.mp (scaled_one h 6 (sq_one q.by')),
    abs_le.mp (scaled h 38 (smallD q h)), h.down (by decide : 6 ≤ 38)]

theorem sqC (h : Tiny t) : C t q ^ 2 = 1 - delta t q := by
  apply Real.sq_sqrt
  linarith [abs_le.mp (smallDelta q h),h.low (by decide : 0 < 6),h.small]

theorem smallC (h : Tiny t) : |1-C t q| ≤ 6*t^6 := by
  have e : 0 ≤ C t q := Real.sqrt_nonneg _
  calc
    _ ≤ |1-C t q| * |1+C t q| :=
      le_mul_of_one_le_right (abs_nonneg _) (by rw [abs_of_nonneg (by linarith)]; linarith)
    _ = |delta t q| := by
      rw [← abs_mul]
      congr 1
      linarith [sqC q h]
    _ ≤ _ := smallDelta q h

theorem expansionC (h : Tiny t) : |1-C t q-2*t^6*q.y^2| ≤ 19*t^12 := by
  have s := sqC q h
  unfold delta at s
  have r := within (smallC q h)
  rw [abs_le]
  constructor <;> linarith only [s,r,sq_nonneg (1-C t q),
    abs_le.mp (scaled h 38 (smallD q h)),h.down (by decide : 12 ≤ 38),
    pow_nonneg h.pos.le 12]

end
end EpsNets3D.Transversals.LocalBall
