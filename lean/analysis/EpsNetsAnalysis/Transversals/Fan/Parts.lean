module

public import EpsNetsAnalysis.Transversals.Fan.Wing
public import EpsNetsAnalysis.Transversals.Service.Select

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

open Vander
variable {o s : ℝ}

variable {k₀ : Key}


theorem wings (e : b ≤ n) (m : U.card ≤ B^H) (t : 0 < B) (p : 0 < a)
    (h : Good (Wing U V Y b) S a) :
    Good (parts U V Y B H n b) S (a/5) := by
  obtain ⟨A,y,F,s,w,r,v⟩ := h
  obtain ⟨k,x,z,d⟩ := split m t r (card_pos.mp (Nat.cast_pos.mp (p.trans_le y))) V
  let l := peak U V B H k
  have l₀ : l ∈ Set.Icc F.L F.R :=
    ⟨(v x d.low).1.1.1.trans d.peak_bounds.1,d.peak_bounds.2.trans (v z d.high).1.1.2⟩
  let E := A.filter fun x => x ∈ earlier U V B H k
  let P := A.filter fun x => V x=l
  let Q := A.filter fun x => V x < l ∧ F.P.eval l+F.Q.eval (Y x) ≤ 0
  let R := A.filter fun x => F.P.eval (V x)+F.Q.eval F.D < 0
  let T := A.filter (tail U V Y B H k F)
  have u (f : I → Prop) [DecidablePred f] : A.filter f ⊆ U := (filter_subset ..).trans r
  have j (f : I → Prop) [DecidablePred f] :
      ∀ x ∈ A.filter f,F.valid (V x) (Y x) := fun _ l => (v _ (mem_filter.mp l).1).1
  apply Service.five (U:=E) (W:=P) (B:=Q) (D:=R) (F:=T) p y
  · intro i g
    rcases d.covers i g with u|u
    · exact .inl (mem_filter.mpr ⟨g,u⟩)
    right
    rcases (below u).eq_or_lt with h|h
    · exact .inl (mem_filter.mpr ⟨g,h⟩)
    right
    by_cases q : F.P.eval l+F.Q.eval (Y i) ≤ 0
    · exact .inl (mem_filter.mpr ⟨g,h,q⟩)
    right
    by_cases a : F.P.eval (V i)+F.Q.eval F.D < 0
    · exact .inl (mem_filter.mpr ⟨g,a⟩)
    exact .inr (mem_filter.mpr ⟨g,mem_filter.mpr ⟨u,h⟩,not_le.mp q,not_lt.mp a⟩)
  · exact fun _ => .inr (.inl ⟨k,F.turn.branch e,
      Panel.support e (s.sub earlier_sub) (fun _ u => (v x d.low).1.1.1.trans (d.before _ u)),
      fun _ u => (mem_filter.mp u).2,fun _ u => F.turns.mpr (v _ (mem_filter.mp u).1).1⟩)
  · intro _
    refine Or.inl (flat s (u (fun x => V x=l)) (j (fun x => V x=l)) ?_)
    intro i a y b
    rw [(mem_filter.mp a).2,←(mem_filter.mp b).2]
    exact (v _ (mem_filter.mp b).1).1.2.2
  · exact fun _ => .inl (flat_clear s l₀ (u (fun x => V x < l ∧ F.P.eval l+F.Q.eval (Y x) ≤ 0)) (j (fun x => V x < l ∧ F.P.eval l+F.Q.eval (Y x) ≤ 0)) (fun _ a => (mem_filter.mp a).2))
  · exact fun _ => .inl (flat_full s (u (fun x => F.P.eval (V x)+F.Q.eval F.D < 0)) (j (fun x => F.P.eval (V x)+F.Q.eval F.D < 0)) (fun _ a => (mem_filter.mp a).2))
  intro q
  apply Or.inr
  apply Or.inr
  apply tail_back (k₀:=k) s w l₀ q
  intro i a
  obtain ⟨p,u⟩ := mem_filter.mp a
  exact ⟨(v _ p).1,(v _ p).2,u⟩

end
end EpsNets3D.Transversals.Fan
