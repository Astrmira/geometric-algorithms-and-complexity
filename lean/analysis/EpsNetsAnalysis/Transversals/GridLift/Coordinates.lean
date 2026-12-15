module

public import EpsNetsAnalysis.Transversals.GridLift.Code
public import EpsNetsAnalysis.Transversals.GridLift.Margins

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


open Nav Hyp

def phi (p : ℤ × ℤ) (h : ℤ) : Code :=
  ⟨2*h,sq p (0,0)+h^2+1,2*p.1,2*p.2,sq p (0,0)+h^2-1⟩

theorem phi_correct (p : ℤ × ℤ) {h : ℤ} (m : 0 < h) : (phi p h).Correct := by
  unfold Code.Correct Code.dot phi
  simp only [Lattice.sq,sub_zero]
  exact ⟨by positivity,by positivity,by ring⟩

theorem phi_form (p q : ℤ × ℤ) {g h : ℤ} (a : 0 < g) (b : 0 < h) :
    2*(form (phi p g).vec (phi q h).vec-1) =
      ((sq p q:ℝ)+((g:ℝ)-h)^2) / ((g:ℝ)*h) := by
  have pg : 0 < (g:ℝ) := by exact_mod_cast a
  have ph : 0 < (h:ℝ) := by exact_mod_cast b
  rw [Code.form_eval]
  simp only [Code.dot,phi,Lattice.sq,sub_zero]
  push_cast
  field_simp
  ring

/-- 所有普通点高度为一，唯一的附加点放在原点上方。 -/
def code (P : Fin n → ℤ × ℤ) (B : ℕ) : Option (Fin n) → Code
  | none => phi (0,0) (height n B)
  | some i => phi (move P B i) 1

theorem correct (P : Fin n → ℤ × ℤ) (B : ℕ) (v) : (code P B v).Correct := by
  cases v with
  | none => exact phi_correct _ (lt_trans zero_lt_one (height_pos n B))
  | some i => exact phi_correct _ one_pos

def maxCode (n B : ℕ) : ℤ := 2*(height n B ^ 2+2)

theorem code_size (b : Box P B) (v) : (code P B v).Size (maxCode n B) := by
  have f := height_pos n B
  have u : 0 < height n B := by omega
  have lo : height n B ≤ height n B ^ 2 := by
    nlinarith only [mul_nonneg u.le (sub_nonneg.mpr f.le)]
  cases v with
  | none =>
    simp only [Code.Size,code,phi,maxCode,Lattice.sq,sub_zero,abs_le]
    omega
  | some i =>
    have r := radial b i
    have le : scale n B^2 ≤ height n B := by
      unfold height;linarith [sq_nonneg (scale n B)]
    have v := r.trans_le ((mul_le_mul_of_nonneg_left le u.le).trans_eq (pow_two _).symm)
    have t : (move P B i).1 ^ 2+(move P B i).2^2+1 < height n B^2 := by
      simpa [Lattice.sq] using v
    have hx : |(move P B i).1| ≤ height n B^2 := by
      rw [abs_le]
      constructor <;> nlinarith [sq_nonneg ((move P B i).1+1),sq_nonneg ((move P B i).1-1),
        sq_nonneg (move P B i).1,sq_nonneg (move P B i).2]
    have hy : |(move P B i).2| ≤ height n B^2 := by
      rw [abs_le]
      constructor <;> nlinarith [sq_nonneg ((move P B i).2+1),sq_nonneg ((move P B i).2-1),
        sq_nonneg (move P B i).1,sq_nonneg (move P B i).2]
    have a := nonneg_sq (move P B i) (0,0)
    rw [abs_le] at hx hy
    simp only [Code.Size,code,phi,maxCode,one_pow,abs_le]
    omega

end
end EpsNets3D.Transversals.GridLift
