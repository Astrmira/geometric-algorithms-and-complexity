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


def Piece (U : Finset I) (V Y : I → ℝ) (b : ℕ) : Class I :=
  fun S A => ∃ F : Panel b,F.covers U S V Y ∧ A ⊆ U ∧ ∀ p ∈ A,F.valid (V p) (Y p)

theorem trim (h : A.Nonempty) (s : F.covers U S V Y)
    (r : ∀ p ∈ A,F.valid (V p) (Y p)) :
    ∃ f : Panel b,f.covers U S V Y ∧ Solid f ∧ ∀ p ∈ A,f.valid (V p) (Y p) := by
  obtain ⟨l,a,v⟩ := exists_min_image A V h
  obtain ⟨q,t,w⟩ := exists_max_image A V h
  obtain ⟨c,d,x⟩ := exists_min_image A Y h
  obtain ⟨z,e,y⟩ := exists_max_image A Y h
  have u := Set.Icc_subset_Icc (r _ a).1.1 (r _ t).1.2
  have k := Set.Icc_subset_Icc (r _ d).2.1.1 (r _ e).2.1.2
  let f : Panel b := ⟨F.P,F.Q,V l,V q,Y c,Y z,F.dp,F.dq,F.first.mono u,F.second.mono k⟩
  refine ⟨f,?_,⟨v _ t,x _ e,?_,?_⟩,fun i j =>
    ⟨⟨v _ j,w _ j⟩,⟨x _ j,y _ j⟩,(r _ j).2.2⟩⟩
  · exact fun i j m => s _ j ⟨u m.1,k m.2.1,m.2.2⟩
  · exact lt_of_le_of_lt (add_le_add_right
      (F.second.monotoneOn (r _ d).2.1 (r _ t).2.1 (x _ t)) _) (r _ t).2.2
  exact lt_of_le_of_lt (add_le_add_left (F.first.monotoneOn (r _ a).1 (r _ e).1 (v _ e)) _)
    (r _ e).2.2

def directions (U : Finset I) (V Y : I → ℝ) (b : ℕ) :=
  either (Flat U V Y) (either (Wing U V Y b) (Wing U Y V b))

theorem branch (u : 0 < a) (h : Good (Piece U V Y b) S a) :
    Good (directions U V Y b) S (a/3) := by
  obtain ⟨A,t,G,s,r,v⟩ := h
  obtain ⟨F,l,w,j⟩ := trim (card_pos.mp (Nat.cast_pos.mp (u.trans_le t))) s v
  let R := A.filter fun x => ¬far F (V x) ∧ ¬far F.turn (Y x)
  let T := A.filter fun x => far F (V x)
  let W := A.filter fun x => far F.turn (Y x)
  apply Service.three (U:=R) (W:=T) (B:=W) u t
  · intro x q
    by_cases d : far F (V x)
    · exact .inr (.inl (mem_filter.mpr ⟨q,d⟩))
    by_cases e : far F.turn (Y x)
    · exact .inr (.inr (mem_filter.mpr ⟨q,e⟩))
    exact .inl (mem_filter.mpr ⟨q,d,e⟩)
  · intro _
    refine Or.inl (flat (A:=R) l ((filter_subset ..).trans r)
      (fun _ e => j _ (mem_filter.mp e).1) ?_)
    intro p m q n
    exact corner w (j _ (mem_filter.mp m).1).1 (j _ (mem_filter.mp n).1).2.1
      (mem_filter.mp m).2.1 (mem_filter.mp n).2.2
  · exact fun _ => .inr (.inl ⟨F,l,w,(filter_subset ..).trans r,
      fun _ m => ⟨j _ (mem_filter.mp m).1,(mem_filter.mp m).2⟩⟩)
  exact fun _ => .inr (.inr ⟨F.turn,l.turn,w.turn,(filter_subset ..).trans r,
    fun _ m => ⟨F.turns.mpr (j _ (mem_filter.mp m).1),(mem_filter.mp m).2⟩⟩)

end
end EpsNets3D.Transversals.Fan
