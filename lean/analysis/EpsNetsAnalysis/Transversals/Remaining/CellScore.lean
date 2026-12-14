module

public import EpsNetsAnalysis.Transversals.Remaining.PortCell

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}

def joinWord (c : Side g → Bool) (h : Pin → Side g → Bool) (p : Pin → Bool) :
    CellV g → Bool := Sum.elim c (fun v => armWord (h v.1) (p v.1) v.2)

theorem reconstruct (x : CellV g → Bool) :
    joinWord (fun u => x (.inl u)) (fun a v => x (node a v))
      (fun a => x (port g a)) = x := by
  funext v
  rcases v with v|⟨a,v|⟨⟩⟩ <;> rfl

theorem join_size (c : Side g → Bool) (h : Pin → Side g → Bool) (p : Pin → Bool) :
    size (joinWord c h p) = size c + (∑ a, size (h a)) + size p := by
  rw [size,Fintype.sum_sum_type,Fintype.sum_prod_type (f:=fun z : Pin × (Side g ⊕ Unit) =>
    (joinWord c h p (.inr z)).toNat)]
  simp_rw [Fintype.sum_sum_type (α₁:=Side g) (α₂:=Unit),Fintype.sum_unique (ι:=Unit)]
  rw [sum_add_distrib,← add_assoc]
  rfl

theorem join_error (c : Side g → Bool) (h : Pin → Side g → Bool) (p : Pin → Bool) :
    errors (cell g) (joinWord c h p) = centerCost c +
    ∑ a, ((∑ r, armCost (h a) (p a) r) + parity (h a (knot g)) (p a) (tailBit c a)) := by
  rw [errors,Fintype.sum_sum_type,Fintype.sum_prod_type]
  apply congrArg (centerCost c + ·)
  refine sum_congr rfl fun a _ => ?_
  rw [Fintype.sum_sum_type,Fintype.sum_unique (ι:=Unit)]
  apply congrArg (· + parity (h a (knot g)) (p a) (tailBit c a))
  refine sum_congr rfl fun r _ => ?_
  rfl

theorem cell_bound (x : CellV g → Bool) :
    size x + 2 ≤ 8*sheets g + (∑ a, (x (port g a)).toNat) + errors (cell g) x := by
  suffices ∀ c h p, size (joinWord (g:=g) c h p) + 2 ≤
      8*sheets g + size p + errors (cell g) (joinWord c h p) by
    have b := this (fun u => x (.inl u)) (fun a v => x (node a v)) (fun a => x (port g a))
    rwa [reconstruct] at b
  intro c h p
  rw [join_size,join_error]
  have t := sum_le_sum (s:=univ) fun a _ => split_pay (h a) (p a) (tailBit c a)
  rw [sum_add_distrib,sum_add_distrib,sum_const,card_univ,Fintype.card_fin,smul_eq_mul] at t
  have u := center_bound c
  unfold size at u
  unfold size
  unfold size at t
  omega

def realize (g : ℕ) (p : Pin → Bool) :=
  joinWord (fill g false) (fun a => fill g (p a)) p

theorem port_real (p : Pin → Bool) (a) : realize g p (port g a) = p a := rfl

theorem realize_size (g : ℕ) (p : Pin → Bool) :
    size (realize g p) = 8*sheets g + size p := by
  simp only [realize,join_size,fill_size,sum_const,card_univ,Fintype.card_fin,smul_eq_mul]
  omega

theorem realize_cost (g : ℕ) (p : Pin → Bool) :
    errors (cell g) (realize g p) = 2 := by
  simp only [realize,join_error,fill_arm,centerCost,fill_clean,sum_const_zero,zero_add]
  exact fill_two g false

end
end EpsNets3D.Transversals.LongGap
