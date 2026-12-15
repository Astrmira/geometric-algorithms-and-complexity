module

public import EpsNetsAnalysis.Transversals.Raffle.Covers

@[expose] public section

namespace EpsNets3D.Transversals.Raffle
noncomputable section
open scoped Classical
open Finset

open Prob Shallow LocalSample Real
variable {I J C κ : Type} [Fintype I] [DecidableEq I]
  {d m p k s n : ℕ} {P : I → Test d} {X T : Finset I} {H : Finset (Finset I)}
  {w t u K : ℝ} {B A : Finset J} {F G : J → Finset I} {l : J → ℕ}


def Hits (G : J → Finset I) (A : Finset J) (t : ℝ) :=
  ∃ V : Finset I,(V.card:ℝ) ≤ t ∧ ∀ j ∈ A,∃ i ∈ V,i ∈ G j

def Linear (G : J → Finset I) (A : Finset J) (w K : ℝ) :=
  ∃ V : Finset I,w*V.card ≤ K ∧ ∀ j ∈ A,∃ i ∈ V,i ∈ G j

omit [Fintype I] [DecidableEq I] in
theorem Hits.mono (g : Hits G A t) (h : B ⊆ A) (b : t ≤ u) :
    Hits G B u := by
  obtain ⟨V,c,r⟩ := g
  exact ⟨V,c.trans b,fun j m => r j (h m)⟩

omit [Fintype I] [DecidableEq I] in
theorem Hits.linear (g : Hits G A t) (e : 0 ≤ w) (b : w*t ≤ K) : Linear G A w K := by
  obtain ⟨V,c,r⟩ := g
  exact ⟨V,(mul_le_mul_of_nonneg_left c e).trans b,r⟩

omit [Fintype I] [DecidableEq I] in
theorem Linear.hits (g : Linear G A w K) (e : 0 < w) : Hits G A (K/w) := by
  obtain ⟨V,c,r⟩ := g
  exact ⟨V,(le_div_iff₀' e).mpr c,r⟩

omit [Fintype I] in
theorem Hits.join [DecidableEq J] (g : Hits G A t) (h : Hits G B u) :
    Hits G (A ∪ B) (t+u) := by
  obtain ⟨V,c,r⟩ := g
  obtain ⟨W,d,b⟩ := h
  refine ⟨V ∪ W,(Nat.cast_le.mpr (card_union_le ..)).trans ?_,?_⟩
  · rw [Nat.cast_add];exact add_le_add c d
  intro j m
  rcases mem_union.mp m with a|a
  · obtain ⟨i,e,f⟩ := r j a
    exact ⟨i,mem_union_left _ e,f⟩
  obtain ⟨i,e,f⟩ := b j a
  exact ⟨i,mem_union_right _ e,f⟩

omit [Fintype I] in
theorem collect [DecidableEq C] [DecidableEq J] (Z : Finset C) (B : C → Finset J)
    (q : C → ℝ) (h : ∀ i ∈ Z,Hits G (B i) (q i)) :
    Hits G (Z.biUnion B) (∑ i ∈ Z,q i) := by
  induction Z using Finset.induction_on with
  | empty =>
    exact ⟨∅,by simp⟩
  | @insert a Z m ih =>
    rw [biUnion_insert,sum_insert m]
    exact (h a (mem_insert_self ..)).join (ih fun i b => h i (mem_insert_of_mem b))

theorem rate_one (d k : ℕ) : 1 ≤ repairRate d k := by
  unfold repairRate LocalSample.scale
  linarith only [show (0:ℝ) ≤ (32768*(k:ℝ))^d*|upper d k| by positivity]

theorem enough (D : 4 ≤ d) (a : 0 < k) (hi : ∀ i ∈ A,Strict P (G i)) (e : 0 < w)
    (z : ∀ i ∈ A,w ≤ ((G i ∩ X).card:ℝ))
    (g : 1 ≤ w → Covers X (A.image G) k w (X.card/w)) :
    Linear G A w (repairRate d k * X.card) := by
  by_cases b : 1 ≤ w
  · have h : ∀ S ∈ A.image G,Strict P S := by
      intro S m
      obtain ⟨i,c,rfl⟩ := mem_image.mp m
      exact hi i c
    have u : (A.image G).Nonempty → w ≤ X.card := by
      intro v
      obtain ⟨i,c⟩ := image_nonempty.mp v
      exact (z i c).trans (Nat.cast_le.mpr (card_le_card inter_subset_right))
    obtain ⟨V,c,r⟩ := (g b).finish D a h e u le_rfl
    rw [←mul_div_assoc] at c
    exact ⟨V,(le_div_iff₀' e).mp c,fun _ t => r _ (mem_image_of_mem _ t)⟩
  refine ⟨X,mul_le_mul_of_nonneg_right ((not_le.mp b).le.trans (rate_one d k))
    (Nat.cast_nonneg _),?_⟩
  intro i m
  obtain ⟨x,u⟩ := card_pos.mp (Nat.cast_pos.mp (e.trans_le (z i m)))
  exact ⟨x,(mem_inter.mp u).2,(mem_inter.mp u).1⟩

end
end EpsNets3D.Transversals.Raffle
