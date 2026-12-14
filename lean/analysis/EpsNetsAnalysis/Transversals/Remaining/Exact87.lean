module

public import EpsNetsAnalysis.Transversals.Remaining.Run

@[expose] public section
namespace EpsNets3D.Transversals.RadonGrid
open Packed Window FiniteBallTables Finset
open scoped Classical

theorem count_prefix (ps : List IntPt3) (f : IntPt3 → Bool) (i : ℕ) (h : i ≤ ps.length) :
    Window.count (fun j => f (getPt3D ps j)) i = ((ps.take i).filter f).length := by
  induction i with
  | zero => simp [Window.count]
  | succ i ih =>
    have l : i < ps.length := h
    rw [Window.count,ih (by omega),get_eq l,List.take_succ_eq_append_getElem l,
      List.filter_append,List.length_append,List.filter_singleton]
    cases f ps[i] <;> simp

theorem complement (A : Finset Point) (h : Hits band A) :
    Window.count (vacant band A) 135 + A.card = 135 := by
  have m := count_prefix band (flags (sites band \ A)) 135 clean.2.1.ge
  rw [List.take_of_length_le clean.2.1.le,omitted_length clean.1 _ sdiff_subset] at m
  change Window.count (vacant band A) 135 = _ at m
  rw [m,card_sdiff_add_card_eq_card h.1,same,card]

theorem lower_of_cover (cert : Closed deck (start deck)) (A : Finset Point)
    (h : StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (1/45) (sites grid) A) :
    87 ≤ A.card := by
  rw [← same] at h
  have hi := table_ok h
  have a := cert _ hi (initial hi)
  have b := complement A h
  omega

/-- 在原整数点集上，对所有有界实开球的强网最小值为 87。 -/
theorem optimum :
    (sites grid).card = 135 ∧
    (∃ A, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (1/45) (sites grid) A ∧
      A.card = 87) ∧
    (∀ A, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (1/45) (sites grid) A →
      87 ≤ A.card) :=
  ⟨upper.1,upper.2,lower_of_cover Packed.exclude⟩

end EpsNets3D.Transversals.RadonGrid
