module

public import EpsNetsAnalysis.Transversals.Proof19.PermBounds

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I : Type} [Fintype I] {q n a : ℕ} {U V W D : Finset I}

abbrev Pair (I : Type) := Bool → Perm I
def trap (P : Finset I × Finset I) (w : Pair I) :=
  ∀ i : Bool, P.1.image (w i) ⊆ P.1 ∪ P.2

theorem trap_size (n : Fintype.card I = 2050*q) (p : 0 < q) (u : 32*q ≤ a) (v : a ≤ 1025*q)
    (b : U.card = a) (c : D.card = 2*q) :
    Sample.chance (trap (U,D)) ≤ ((2:ℝ)^(26*q) / ((2050*q).choose a:ℝ))^2 := by
  have y : (U∪D).card.choose a ≤ (2050*q).choose (2*q) := by
    apply le_trans (Nat.choose_le_choose a (le_trans (card_union_le ..)
      (by omega : U.card+D.card ≤ a+2*q)))
    rw [←Nat.choose_symm (by omega : a ≤ a+2*q),Nat.add_sub_cancel_left]
    exact Nat.choose_le_choose _ (by omega)
  have e := Sample.iid (fun (_ : Bool) (f : Perm I) => U.image f ⊆ U∪D)
  rw [show trap (U,D) = (fun w : Pair I => ∀ i, U.image (w i) ⊆ U ∪ D) from rfl,e]
  simp only [probability,n,b,prod_const,card_univ,Fintype.card_bool]
  apply pow_le_pow_left₀ (by positivity)
  exact div_le_div_of_nonneg_right ((by exact_mod_cast y :
    ((U∪D).card.choose a:ℝ) ≤ ((2050*q).choose (2*q):ℝ)).trans (up p)) (by positivity)

theorem ratio {x y z : ℝ} (v : 0 < z) (u : z^(160:ℕ) ≤ x)
    (b : y ≤ z^26) :
    (x*y)*(z^26/x)^2 ≤ 1/z^82 := by
  have m : 0 < x := lt_of_lt_of_le (by positivity) u
  apply le_trans (mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left b m.le) (sq_nonneg _))
  field_simp
  exact u

end
end EpsNets3D.Transversals.Hard.Limited
