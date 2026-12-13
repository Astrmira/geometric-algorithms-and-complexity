module

public import EpsNetsAnalysis.Transversals.Rank.Fiber
public import EpsNetsAnalysis.Transversals.Rank.Mean

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

theorem sum_X (S T : Finset I) (m : ℕ) :
    ∑ V ∈ fiber S m,X T V = ((fiber (S∪T) m).card:ℝ) := by
  simp only [X,sum_boole]
  congr 2
  ext V
  simp [and_assoc]

theorem mean_X (S T : Finset I) (a : S.card ≤ m) (e : m ≤ Fintype.card I) :
    mean (fiber S m) (X T) =
      ways (m-S.card) (T\S).card / ways (Fintype.card I-S.card) (T\S).card := by
  have l := card_le_univ (S∪T)
  rw [join_card] at l
  have o := ways_pos (n:=Fintype.card I-S.card) (k:=(T\S).card) (by omega)
  have k := ways_pos (n:=Fintype.card I-S.card) (k:=m-S.card) (by omega)
  rw [mean,sum_X,card_fiber a]
  by_cases u : (S∪T).card ≤ m
  · rw [card_fiber u,join_card,←Nat.sub_sub,←Nat.sub_sub]
    apply (div_eq_div_iff k.ne' o.ne').mpr
    have b := Nat.choose_mul (n:=Fintype.card I-S.card)
      (show (T\S).card ≤ m-S.card by rw [join_card] at u;omega)
    unfold ways
    rw [mul_comm,mul_comm (((m-S.card).choose (T\S).card):ℝ)]
    exact_mod_cast b.symm
  have v : fiber (S∪T) m = ∅ := by
    apply eq_empty_of_forall_notMem
    intro V y
    obtain ⟨c,t⟩ := fiber_mem.mp y
    exact u ((card_le_card t).trans_eq c)
  rw [join_card] at u
  simp [ways,v,Nat.choose_eq_zero_of_lt (show m-S.card < (T\S).card by omega)]

theorem mean_first (S : Finset I) (f : Act I) : mean (fiber S S.card) f = f S := by
  apply mean_eq (fiber_ne le_rfl (card_le_univ _))
  intro T v
  obtain ⟨t,e⟩ := fiber_mem.mp v
  rw [eq_of_subset_of_card_le e t.le]

end
end EpsNets3D.Transversals.Rank
