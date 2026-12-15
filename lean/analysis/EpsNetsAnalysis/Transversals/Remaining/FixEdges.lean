module

public import EpsNetsAnalysis.Transversals.Remaining.CoverRows

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {D : I → I → ℝ} {K S : Graph I} {v : I}

def free (K : Graph I) (e : Finset I) := if e ∈ K then 0 else 1

theorem free_pay (K S : Graph I) :
    HalfPrice.pay (free K) S + K.card = (K ∪ S).card := by
  have p : HalfPrice.pay (free K) S = (S \ K).card := by
    unfold HalfPrice.pay free
    have e : S \ K = S.filter (fun x => x ∉ K) := by ext;simp
    rw [e,← Nat.cast_id (S.filter (fun x => x ∉ K)).card,← sum_boole]
    refine sum_congr rfl fun i _ => ?_
    split <;> simp_all
  rw [p,← card_sdiff_add_card_eq_card (show K ⊆ K ∪ S from subset_union_left)]
  have g : (K ∪ S) \ K = S \ K := by ext; simp
  rw [g]

def Model.pinned (f : Model D) (v : I) (K : Graph I) := K ∪ f.pick v (free K)

theorem Model.pin_ok (f : Model D) (k : K ⊆ incident (optional D) v) :
    (navigate f.loyal).row v (f.pinned v K) ∧
    ∀ S, (navigate f.loyal).row v S → K ⊆ S → (f.pinned v K).card ≤ S.card := by
  obtain ⟨m,z⟩ := f.picked v (free K)
  refine ⟨⟨union_subset k m.1,(navigate f.loyal).mono m.2 subset_union_right⟩,?_⟩
  intro S h s
  have w := Nat.add_le_add_right (z S h) K.card
  rw [free_pay,free_pay,union_eq_right.mpr s] at w
  exact w

theorem Model.extension (f : Model D) :
    (navigate f.loyal).extend v K ((navigate f.loyal).r v) ↔
      K ⊆ incident (optional D) v ∧ (f.pinned v K).card = (f.pick v (fun _ => 1)).card := by
  rw [f.row_min]
  constructor
  · rintro ⟨X,h,u,e⟩
    have s := u.trans h.1
    have z := f.pin_ok s
    exact ⟨s,(le_trans (z.2 X h u) e.le).antisymm (Stars.Task.minimal z.1)⟩
  rintro ⟨k,r⟩
  exact ⟨_,(f.pin_ok k).1,subset_union_left,r⟩

theorem Model.pins (f : Model D) : Pins (navigate f.loyal) f.pinned := by
  intro v K h
  obtain ⟨m,e⟩ := f.extension.mp h
  exact ⟨(f.pin_ok m).1,subset_union_left,e.trans (f.row_min v)⟩

end
end EpsNets3D.Transversals.Choice
