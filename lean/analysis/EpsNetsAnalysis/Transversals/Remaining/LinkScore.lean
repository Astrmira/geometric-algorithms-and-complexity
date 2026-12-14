module

public import EpsNetsAnalysis.Transversals.Remaining.OddChain

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}

def alternate (a : Bool) (j : ℕ) := if j%2=0 then a else !a
def middle (g : ℕ) (a : Bool) (j : Fin (2*g)) := alternate a (j.val+1)

theorem front_alt (a : Bool) (i : Fin (2*g+1)) :
    front a (middle g a) i = alternate a i.val := by
  cases i using Fin.cases
  · rfl
  rw [front_succ]
  rfl

theorem alt_one (a : Bool) (j : ℕ) : (xor (alternate a j) (alternate a (j+1))).toNat = 1 := by
  unfold alternate
  split_ifs <;> first | omega | cases a <;> decide

theorem odd_exact (g : ℕ) (a b : Bool) :
    changes a b (middle g a) = 2*g + (xor a b).toNat := by
  unfold changes size changeBit
  rw [Fin.sum_univ_castSucc]
  simp only [front_alt,back_cast,Fin.val_castSucc,back_end,Fin.val_last,middle,alt_one]
  have e : alternate a (2*g) = a := by simp [alternate]
  simp [e]

abbrev Socket (g : ℕ) := Fin (2*g+1) ⊕ (Fin (2*g) × Bool)
abbrev Panel (g : ℕ) := Fin (2*g+1) ⊕ Fin (2*g)

def lineLoss (a b : Bool) (u : Fin (2*g) → Bool) (p : Socket g → Bool) : Panel g → ℕ
  | .inl j => parity (front a u j) (back b u j) (p (.inl j))
  | .inr i => parity (u i) (p (.inr (i,true))) (p (.inr (i,false)))

theorem socket_count (g : ℕ) : Fintype.card (Socket g) = 6*g+1 := by simp [Socket];omega
theorem panel_count (g : ℕ) : Fintype.card (Panel g) = 4*g+1 := by simp [Panel];omega

theorem charge (a b : Bool) (u : Fin (2*g) → Bool) (p : Socket g → Bool) :
    size u + size p ≤ 6*g+(xor a b).toNat + ∑ l, lineLoss a b u p l := by
  have z := sum_le_sum (s:=univ) fun i _ =>
    (GirthGap.port (front a u i) (back b u i) (p (.inl i))).1
  have y := sum_le_sum (s:=univ) fun i _ =>
    (bit_sum (u i) (p (.inr (i,true))) (p (.inr (i,false)))).1
  rw [sum_add_distrib] at z
  rw [sum_add_distrib,sum_add_distrib,sum_add_distrib,sum_const,card_univ,Fintype.card_fin,smul_eq_mul] at y
  have c := odd_bound a b u
  unfold changes size changeBit at c
  simp only [size,Fintype.sum_sum_type,Fintype.sum_prod_type,Fintype.sum_bool,lineLoss,
    sum_add_distrib,parity] at *
  omega

end
end EpsNets3D.Transversals.LongGap
