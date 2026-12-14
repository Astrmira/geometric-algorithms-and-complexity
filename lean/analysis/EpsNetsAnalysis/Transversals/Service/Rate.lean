module

public import EpsNetsAnalysis.Transversals.TimeGrid.Assignment
public import EpsNetsAnalysis.Transversals.BandCover.Fractions

@[expose] public section

namespace EpsNets3D.Transversals.Service
noncomputable section
open scoped Classical
open Finset

open Real TimeGrid Shallow
variable {I J : Type} {S A X : Finset I} {d L : ℕ} {M w h t C E : ℝ}
  {P : I → Test d} {R T V : Finset I → Finset I → Prop}


abbrev Class (I : Type) := Finset I → Finset I → Prop

def Good (R : Class I) (S : Finset I) (t : ℝ) :=
  ∃ A : Finset I,t ≤ A.card ∧ R S A

def either (R T : Class I) : Class I := fun S A => R S A ∨ T S A

theorem alternatives : Good (either R T) S t ↔ Good R S t ∨ Good T S t := by
  constructor
  · rintro ⟨A,h,p|q⟩
    · exact .inl ⟨A,h,p⟩
    exact .inr ⟨A,h,q⟩
  rintro (⟨A,h,p⟩|⟨A,h,p⟩)
  · exact ⟨A,h,.inl p⟩
  exact ⟨A,h,.inr p⟩

theorem Good.lower (a : Good R S t) (d : h ≤ t) : Good R S h := by
  obtain ⟨A,b,c⟩ := a
  exact ⟨A,d.trans b,c⟩

theorem Good.change (a : Good R S t) (d : ∀ A,R S A → T S A) : Good T S t := by
  obtain ⟨A,b,c⟩ := a
  exact ⟨A,b,d _ c⟩

/-- 按完整真迹计费，允许每个查询自选一组满足给定条件的重标记。 -/
def Rate [DecidableEq I] (P : I → Test d) (R : Class I) (L : ℕ) (M w C : ℝ) :=
  ∀ (J : Type) [DecidableEq J] (G : J → Finset I) (Y : ℕ → Finset J),
    (∀ i ∈ range L,∀ j ∈ Y i,Strict P (G j) ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      Good R (G j) (2^i/w)) → Budget G Y L M C

theorem Rate.reduce [DecidableEq I] (v : Rate P T L M (w*h) C) (a : 0 < w)
    (g : ∀ S t,0 < t → Good R S t → Good T S (t/h)) : Rate P R L M w C := by
  intro J _ G Y r
  apply v
  intro i x j y
  obtain ⟨s,b,d⟩ := r i x j y
  exact ⟨s,b,by rw [←div_div];exact g _ _ (by positivity) d⟩

theorem Rate.union [DecidableEq I] (a : Rate P R L M w C) (b : Rate P T L M w E) :
    Rate P (either R T) L M w (C+E) := by
  intro J _ G Y r
  let A := fun i => (Y i).filter fun j => Good R (G j) (2^i/w)
  let B := fun i => (Y i).filter fun j => Good T (G j) (2^i/w)
  have x := a J G A (fun i t j k => by
    obtain ⟨l,g⟩ := mem_filter.mp k
    obtain ⟨v,h,_⟩ := r _ t _ l
    exact ⟨v,h,g⟩)
  have y := b J G B (fun i t j k => by
    obtain ⟨l,g⟩ := mem_filter.mp k
    obtain ⟨v,h,_⟩ := r _ t _ l
    exact ⟨v,h,g⟩)
  apply (x.union y).mono _ le_rfl
  intro i t j m
  exact mem_union.mpr ((alternatives.mp (r _ t _ m).2.2).imp
    (fun l => mem_filter.mpr ⟨m,l⟩) (fun l => mem_filter.mpr ⟨m,l⟩))

end
end EpsNets3D.Transversals.Service
