module

public import EpsNetsAnalysis.Transversals.Rank.Support
public import EpsNetsAnalysis.Transversals.Rank.State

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

def turn (E : Exp I) : Exp I where
  toFun := fun f => E (fun S => f (univ\S))
  map_add' := fun f g => map_add E (fun S => f (univ\S)) (fun S => g (univ\S))
  map_smul' := fun c f => map_smul E c (fun S => f (univ\S))

theorem turn_X (E : Exp I) (S : Finset I) : turn E (X S) = E (miss S) := by
  change E (fun T => X S (univ\T)) = _
  congr 1
  ext T
  rw [miss_apply,X]
  simp [subset_sdiff]

theorem Low.turn (h : Low n f) : Low n (fun S => f (univ\S)) := by
  induction h with
  | monoX S a =>
    have e : (fun T => X S (univ\T)) = Rank.miss S := by
      ext T
      simp [X,miss_apply,subset_sdiff]
    rw [e];exact (Low.miss S).raise a
  | add _ _ a b => exact a.add b
  | smul r _ a => exact a.smul r

theorem State.turn (h : State E t) : State (Rank.turn E) t :=
  ⟨h.unit,fun a => h.psd a.turn⟩

theorem subcost (h : State E t) : turn E cost = (Fintype.card I : ℝ)-E cost := by
  have l : (fun S => cost (univ\S)) = (Fintype.card I : ℝ) • (1:Act I)-cost := by
    ext T
    simp [cost,card_sdiff_of_subset (subset_univ T),Nat.cast_sub (card_le_univ _)]
  change E (fun S => cost (univ\S)) = _
  rw [l,map_sub,map_smul,h.unit,smul_eq_mul,mul_one]

theorem no_large_miss (h : Relax R t c E) (l : S.card < t)
    (g : Fintype.card I < S.card+opt R) : E (miss S)=0 := by
  have x := h.toState.literals ((Low.miss S).raise l.le) (miss_idem S)
  have f : ¬Cover R (univ\S) := by
    intro a
    have u := a.opt_le
    rw [card_sdiff_of_subset (subset_univ _),card_univ] at u
    have := card_le_univ S
    omega
  obtain ⟨j,u⟩ := misses.mp f
  have e : demand (req R j) * miss S = -miss S := by
    ext T
    simp only [Pi.mul_apply,Pi.neg_apply,miss_apply,demand_apply]
    split
    next a =>
      have t : Disjoint (req R j) T := by
        refine disjoint_left.mpr fun i b y => disjoint_left.mp u b ?_
        exact mem_sdiff.mpr ⟨mem_univ _,fun z => disjoint_left.mp a z y⟩
      simp [disjoint_iff_inter_eq_empty.mp t]
    simp
  have p := h.cover j (Low.miss S) l
  rw [miss_idem,e,map_neg] at p
  linarith

end
end EpsNets3D.Transversals.Rank
