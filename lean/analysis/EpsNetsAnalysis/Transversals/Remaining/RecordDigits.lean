module

public import EpsNetsAnalysis.Transversals.Remaining.RecordHom

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def digits (B : ℕ) : ℕ → ℕ → ℕ → Bool
  | 0, u, v => decide (u ≤ v)
  | d+1, u, v => decide (u%B ≤ v%B) && digits B d (u/B) (v/B)

def shift (a : Coef) := fun i => a (i+1)

theorem first_digit (B d : ℕ) (a : Coef) :
    hom (d+1) a B 1 = a 0 + B*hom d (shift a) B 1 := by
  simp only [hom,one_pow,mul_one,Nat.cast_id,shift]
  rw [sum_range_succ',Finset.mul_sum,add_comm]
  simp only [pow_zero,mul_one,pow_succ]
  congr 1
  refine sum_congr rfl fun i _ => ?_
  ring

theorem digit_step (B d : ℕ) (a : Coef) (h : hom (d+1) a 1 1 < B) :
    hom (d+1) a B 1 % B = a 0 ∧ hom (d+1) a B 1 / B = hom d (shift a) B 1 ∧
    hom d (shift a) 1 1 < B := by
  have h1 := (mag_hom (d+1) a (Nat.zero_le _)).trans_lt h
  rw [first_digit] at h ⊢
  rw [Nat.add_mul_mod_self_left,Nat.mod_eq_of_lt h1,Nat.add_mul_div_left _ _ (by omega),
    Nat.div_eq_of_lt h1,zero_add]
  simp only [one_mul] at h
  exact ⟨rfl,rfl,by omega⟩

theorem digits_ok {B d : ℕ} {a b : Coef}
    (u : hom d a 1 1 < B) (v : hom d b 1 1 < B)
    (w : digits B d (hom d a B 1) (hom d b B 1) = true) :
    ∀ i ≤ d, a i ≤ b i := by
  induction d generalizing a b with
  | zero =>
    simp [digits,hom] at w
    intro i k
    simpa [Nat.eq_zero_of_le_zero k] using w
  | succ d ih =>
    obtain ⟨x,y,z⟩ := digit_step B d a u
    obtain ⟨e,f,g⟩ := digit_step B d b v
    rw [digits,x,e,y,f,Bool.and_eq_true,decide_eq_true_eq] at w
    intro i hi
    cases i with
    | zero => exact w.1
    | succ i => exact ih z g w.2 i (by omega)

end
end EpsNets3D.Transversals.Records
