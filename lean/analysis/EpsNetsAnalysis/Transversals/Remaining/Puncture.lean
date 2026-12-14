module

public import EpsNetsAnalysis.Transversals.Remaining.FlippedWire

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}
abbrev Hole (g : ℕ) := {r : Side g // r ≠ origin g}

theorem puncture (f : Side g → ℕ) : (∑ r : Hole g, f r.val) + f (origin g) = ∑ r, f r := by
  have p : ∀ r, r ∈ (univ.erase (origin g)) ↔ r ≠ origin g := fun r => by simp
  rw [← sum_subtype _ p, sum_erase_add _ _ (mem_univ _)]

theorem hole_card (g : ℕ) : Fintype.card (Hole g) + 1 = 3*sheets g := by
  simpa [sheets] using puncture (g:=g) (fun _ => 1)

def centerCost (x : Side g → Bool) := ∑ r : Hole g, fault (wire g r.val) x
def tailBit (x : Side g → Bool) (a : Pin) := x (wire g (origin g) a)

theorem center_bound (x : Side g → Bool) :
    size x + 2 ≤ 2*sheets g + size (tailBit x) + centerCost x := by
  let f := fun s : Sheet g => ∑ a, (x (wire g (0,s) a)).toNat
  let c := fun r => fault (wire g r) x
  have a : size x = ∑ s, f s := (part g 0 (fun v => (x v).toNat)).symm
  have b : f 1 = size (tailBit x) := rfl
  have z : centerCost x + c (0,1) = ∑ r, c r := puncture c
  have u : ∑ s, c (0,s) ≤ ∑ r, c r := by
    rw [Fintype.sum_prod_type]
    exact single_le_sum (f:=fun i => ∑ s, c (i,s)) (fun _ _ => Nat.zero_le _) (mem_univ 0)
  have h : ∑ s ∈ univ.erase (1 : Sheet g), f s ≤
      ∑ s ∈ univ.erase (1 : Sheet g), (2+c (0,s)) :=
    sum_le_sum fun s _ => row_le (wire g (0,s)) x
  rw [sum_add_distrib,sum_const,smul_eq_mul] at h
  have v := card_erase_add_one (mem_univ (1 : Sheet g))
  rw [card_univ] at v
  have w := sum_erase_add _ f (mem_univ 1)
  have t := sum_erase_add _ (fun s => c (0,s)) (mem_univ 1)
  unfold sheets
  omega

end
end EpsNets3D.Transversals.LongGap
