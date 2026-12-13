module

public import EpsNetsAnalysis.Transversals.Congruent.Sites

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

open Grid
variable {z : Cell} {r : Label}

def commonDen (K : ℕ) : ℕ → ℕ
  | 0 => 1
  | j+1 => commonDen K j * ((den K (j+1))^2+1)

def magnify (K d : ℕ) := 512*rad K d*(den K d)^2*commonDen K d

theorem common_pos (K i : ℕ) : 0 < commonDen K i := by
  induction i with
  | zero => exact one_pos
  | succ j ih => rw [commonDen];positivity

theorem scale_pos (k : 1 ≤ K) (d : ℕ) : 0 < (magnify K d:ℝ) := by
  have a := rad_pos k d
  have l := den_lo k d
  have c := common_pos K d
  unfold magnify
  push_cast
  positivity

def Integral (x : ℝ) := ∃ z : ℤ, x = z

namespace Integral

variable {x y : ℝ}

theorem nat (m : ℕ) : Integral m := ⟨m,by simp⟩
theorem zero : Integral 0 := ⟨0,by simp⟩
theorem one : Integral 1 := ⟨1,by simp⟩

theorem add (p : Integral x) (q : Integral y) : Integral (x+y) := by
  obtain ⟨z,rfl⟩ := p
  obtain ⟨w,rfl⟩ := q
  exact ⟨z+w,by simp⟩

theorem sub (p : Integral x) (q : Integral y) : Integral (x-y) := by
  obtain ⟨z,rfl⟩ := p
  obtain ⟨w,rfl⟩ := q
  exact ⟨z-w,by simp⟩

theorem mul (p : Integral x) (q : Integral y) : Integral (x*y) := by
  obtain ⟨z,rfl⟩ := p
  obtain ⟨w,rfl⟩ := q
  exact ⟨z*w,by simp⟩

theorem pow (p : Integral x) (n : ℕ) : Integral (x^n) := by
  obtain ⟨z,rfl⟩ := p
  exact ⟨z^n,by simp⟩

end Integral

def Whole (w : ℝ) (z : ℂ) := Integral (w*z.re) ∧ Integral (w*z.im)

theorem Whole.mul {w v : ℝ} {x y : ℂ} (p : Whole w x) (q : Whole v y) :
    Whole (w*v) (x*y) := by
  unfold Whole
  rw [Complex.mul_re,Complex.mul_im]
  constructor
  · convert (p.1.mul q.1).sub (p.2.mul q.2) using 1
    ring
  convert (p.1.mul q.2).add (p.2.mul q.1) using 1
  ring

theorem twist_int (K d i t : ℕ) :
    Whole ((den K i:ℝ)^2 + 1) (twist K d i t) := by
  unfold twist
  split
  · simp [Whole,Integral.zero,((Integral.nat (den K i)).pow 2).add Integral.one]
  unfold Whole
  simp only [rot]
  rw [mul_div_cancel₀ _ (by positivity : (den K i:ℝ)^2+1 ≠ 0),
    mul_div_cancel₀ _ (by positivity : (den K i:ℝ)^2+1 ≠ 0)]
  exact ⟨((Integral.nat _).pow _).sub Integral.one,⟨2*(den K i:ℤ),by simp⟩⟩

theorem direction_int (K d t i : ℕ) :
    Whole (commonDen K i) (direction K d t i) := by
  induction i with
  | zero => simp [commonDen,direction,Whole,Integral.one,Integral.zero]
  | succ i ih =>
    rw [direction,commonDen]
    push_cast
    exact ih.mul (twist_int ..)

theorem gap_int (k : 1 ≤ K) (m : i ≤ d) : Integral ((den K d:ℝ)*gap K i) := by
  have p : (0:ℝ) < den K i := by exact_mod_cast (den_lo k i : 0 < den K i)
  have e : den K d = 8^(d-i) * den K i := by
    unfold den
    rw [mul_left_comm,←pow_add,Nat.sub_add_cancel m]
  rw [gap,e,Nat.cast_mul,mul_assoc,mul_one_div,div_self p.ne',mul_one]
  exact Integral.nat _

end
end EpsNets3D.Transversals.UnitBall
