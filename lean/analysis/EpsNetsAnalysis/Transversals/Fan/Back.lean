module

public import EpsNetsAnalysis.Transversals.Fan.Positive
public import EpsNetsAnalysis.Transversals.Fan.Origin
public import EpsNetsAnalysis.Transversals.Fan.Front

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}

open PowerSlice CurveOrder Service Shallow
variable {n N m : ℕ} {P : I → Test m} {c : Design} {w u : ℝ} {F : Vander.Panel b}


def Back (U : Finset I) (V Y : I → ℝ) (B H b : ℕ) : Class I :=
  fun S A => ∃ k,(side U V B H k).Nonempty ∧
    Vander.Region (group U V B H k) S A V Y (peak U V B H k) b

theorem back [Fintype I] [DecidableEq I] (e : Vander.Thick b n) (p : 0 < b)
    (fit : Fit c n N (w*(b*b)*2)) (u : 1 ≤ w) (dim : 4 ≤ m)
    (a : U.card ≤ N) (r : Vander.Spread U V c.D) (Y : I → ℝ) (B H : ℕ) :
    Rate P (Back U V Y B H b) c.L c.M w (Vander.price c m b n w*(H+1)*U.card) := by
  intro J _ G T h
  obtain ⟨A,v⟩ := fixed (zero_lt_one.trans_le u) (R:=Back U V Y B H b) (Y:=T) (G:=G)
    (fun _ l _ s => (h _ l _ s).2.2)
  have helper (j) (z : j ∈ TimeGrid.queries T c.L) :
      ∃ k,(side U V B H k).Nonempty ∧
      Vander.Region (group U V B H k) (G j) (A j) V Y (peak U V B H k) b := by
    obtain ⟨i,t,l⟩ := TimeGrid.query.mp z
    exact (v i t j l).2
  choose! k d f using helper
  rw [mul_assoc]
  have z : ∑ z ∈ (TimeGrid.queries T c.L).image k,((group U V B H z).card:ℝ) ≤
      (H+1:ℝ)*U.card :=
    (sum_le_sum fun _ _ => Nat.cast_le.mpr (card_le_card group_sub)).trans (side_quantity ..)
  apply TimeGrid.Budget.byKey k (price_nonneg p u fit) z
  intro z q
  obtain ⟨j,t,rfl⟩ := mem_image.mp q
  obtain ⟨x,g,l⟩ := attained (d _ t)
  have sub : group U V B H (k j) ⊆ U := group_sub.trans side_sub
  apply Vander.budget (Y:=Y) (A₀:=A) e p fit u dim ((card_le_card sub).trans a)
    r (side_sub g) sub
  · exact fun _ s => (mem_filter.mp s).2.trans_eq l.symm
  · exact fun _ t _ s => (h _ t _ (Occurrences.member.mp s).1).1
  intro i r y s
  obtain ⟨t,w⟩ := Occurrences.member.mp s
  rw [l,←w]
  exact ⟨(v _ r _ t).1,(h _ r _ t).2.1,f _ (TimeGrid.query.mpr ⟨i,r,t⟩)⟩

end
end EpsNets3D.Transversals.Fan
