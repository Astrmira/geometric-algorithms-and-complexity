module

public import EpsNetsAnalysis.Transversals.Rank.Extension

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

def normSq (A : Finset (Finset I)) (l : ℕ) (f : Act I) :=
  (∑ S ∈ A,(f S)^2)/ways (Fintype.card I) l

theorem scale_identity (b : l ≤ m) :
    ways n m * ways m l = ways n l * ways (n-l) (m-l) := by
  unfold ways
  exact_mod_cast (Nat.choose_mul (n:=n) b)

theorem single_mean (f : Act I) (s : S.card=l) (b : l ≤ m) (u : m ≤ Fintype.card I) :
    (mean (fiber S m) f)^2 / ways (Fintype.card I) l ≤
      mean (slice I m) (f^2) / ways m l := by
  have q := ways_pos (b.trans u)
  apply le_trans (div_le_div_of_nonneg_right (mean_sq _ _) q.le)
  rw [mean,mean,card_fiber (s.le.trans b),s,card_slice,div_div,div_div]
  let n := Fintype.card I
  change (∑ T ∈ fiber S m,(f T)^2)/(ways (n-l) (m-l)*ways n l) ≤
    (∑ T ∈ slice I m,(f T)^2)/(ways n m*ways m l)
  rw [scale_identity b,mul_comm (ways (n-l) _)]
  apply div_le_div_of_nonneg_right _ (mul_nonneg (ways_nonneg ..) (ways_nonneg ..))
  exact sum_le_sum_of_subset_of_nonneg (filter_subset ..) (fun _ _ _ => sq_nonneg _)

theorem conditional (V : Finset I) (f : Act I) (b : l ≤ m) (u : m ≤ Fintype.card I)
    (g : ways V.card l / ways m l ≤ a^2) :
    normSq (V.powersetCard l) l (fun S => mean (fiber S m) f) ≤
      a^2 * mean (slice I m) (f^2) := by
  rw [normSq,sum_div]
  refine (sum_le_sum (s:=V.powersetCard l)
    (fun S t => single_mean f (mem_powersetCard.mp t).2 b u)).trans ?_
  rw [sum_const,nsmul_eq_mul,card_powersetCard]
  apply le_trans _ (mul_le_mul_of_nonneg_right g (mean_nonneg (x:=f^2) fun i _ => sq_nonneg _))
  unfold ways
  exact le_of_eq (by ring)

end
end EpsNets3D.Transversals.Rank
