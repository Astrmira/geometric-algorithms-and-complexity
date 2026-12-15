module

public import EpsNetsAnalysis.Transversals.Tower.Core

@[expose] public section

namespace EpsNets3D.Transversals.Tower
noncomputable section
open scoped Classical
open Finset

open Real Packet Nav

variable {A B X L I J W V Z : Type} {k d n : ℕ} {s t p q ξ : ℝ} {r : Rates ξ}
  [Fintype X] [Fintype L] [Fintype I] [Fintype J] [Fintype W] [Fintype V]
  [DecidableEq I] [DecidableEq J] [DecidableEq L] [DecidableEq X] [DecidableEq W]

variable (T : Model r k X L) (f : W → I → J)


variable {T f} {S : Finset (Site I J W T)}

omit [Fintype J] [Fintype W] [DecidableEq J] [DecidableEq L] [DecidableEq X] [DecidableEq W] in
theorem per_group (a : Cover (admits T f) S) (c : price r k I ≤ s)
    (p : 0 ≤ s) (w : W) :
    price r k I ≤ labelFee T f S w + s*queryFee T S w := by
  by_cases h : ∃ z,.inr (w,z) ∈ S
  · obtain ⟨z,h⟩ := h
    have q : 1 ≤ queryFee T S w := by
      have e : pick S (.inr (w,z))=1 := by simp [pick,h]
      exact e.ge.trans (single_le_sum (f:=fun y => pick S (.inr (w,y)))
        (fun _ _ => by unfold pick;split <;> norm_num) (mem_univ z))
    have l : 0 ≤ labelFee T f S w :=
      sum_nonneg fun _ _ => sum_nonneg fun _ _ => by unfold pick;split <;> norm_num
    exact c.trans ((le_mul_of_one_le_right p q).trans (le_add_of_nonneg_left l))
  have v : 0 ≤ queryFee T S w := sum_nonneg fun _ _ => by unfold pick;split <;> norm_num
  apply le_add_of_le_of_nonneg _ (mul_nonneg p v)
  let c' (i : I) (l : L) := decide (Sum.inl (i,f w i,l) ∈ S)
  have b (z : Test I T) :
      ∃ i, ∃ l ∈ T.G.hit z.val.1 (z.val.2 i), c' i l=true := by
    obtain ⟨t,m,g⟩ := a (.inr (w,z))
    rcases t with ⟨i,j,l⟩|⟨w',z'⟩
    · change f w i=j ∧ l ∈ T.G.hit z.val.1 (z.val.2 i) at g
      obtain ⟨rfl,e⟩ := g
      exact ⟨i,l,e,decide_eq_true m⟩
    change w'=w at g
    subst w'
    exact (h ⟨z',m⟩).elim
  apply (spent T c' b).trans_eq
  unfold labelFee
  apply sum_congr rfl
  intro i _
  rw [← sum_boole]
  apply sum_congr rfl
  intro l _
  simp [c',pick]

omit [DecidableEq L] [DecidableEq X] [DecidableEq W] in
theorem lower (h : congestion f s) (a : Cover (admits T f) S) (c : price r k I ≤ s)
    (p : 0 < s) :
    (Fintype.card W:ℝ)*price r k I/s ≤ S.card := by
  have v := sum_le_sum (s:=univ) (fun w _ => per_group a c p.le w)
  rw [sum_const,card_univ,nsmul_eq_mul,sum_add_distrib,←mul_sum] at v
  rw [div_le_iff₀ p,mul_comm _ s,←exact_bill S,mul_add]
  exact v.trans (add_le_add (bill h) le_rfl)

end
end EpsNets3D.Transversals.Tower
