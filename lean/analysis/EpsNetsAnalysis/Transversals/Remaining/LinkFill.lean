module

public import EpsNetsAnalysis.Transversals.Remaining.LinkScore

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}

def signal (a b : Bool) (u : Fin (2*g) → Bool) : Socket g → Bool
  | .inl j => changeBit a b u j
  | .inr (_,true) => true
  | .inr (i,false) => !u i

theorem signal_clean (a b : Bool) (u : Fin (2*g) → Bool) (l : Panel g) :
    lineLoss a b u (signal a b u) l = 0 := by
  cases l with
  | inl j => exact (GirthGap.port (front a u j) (back b u j) true).2
  | inr i =>
    change parity (u i) true (!u i) = 0
    cases u i <;> decide

theorem paid (g : ℕ) (a b : Bool) :
    size (middle g a) + size (signal a b (middle g a)) = 6*g + (xor a b).toNat := by
  have c := odd_exact g a b
  have t (v : Bool) : v.toNat + (!v).toNat = 1 := by cases v <;> decide
  have d := sum_congr (rfl : (univ : Finset (Fin (2*g)))=univ)
    (fun i _ => t (middle g a i))
  rw [sum_add_distrib,sum_const,card_univ,smul_eq_mul,mul_one] at d
  rw [Fintype.card_fin] at d
  unfold changes size at c
  simp only [size,Fintype.sum_sum_type,Fintype.sum_prod_type,Fintype.sum_bool,signal,
    sum_add_distrib,Bool.toNat_true,sum_const,card_univ,Fintype.card_fin,smul_eq_mul,mul_one]
  omega

end
end EpsNets3D.Transversals.LongGap
