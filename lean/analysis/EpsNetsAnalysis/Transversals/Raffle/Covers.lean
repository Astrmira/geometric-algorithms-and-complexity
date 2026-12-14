module

public import EpsNetsAnalysis.Transversals.Raffle.Mixed

@[expose] public section

namespace EpsNets3D.Transversals.Raffle
noncomputable section
open scoped Classical
open Finset

open Prob Shallow LocalSample Real
variable {I J C κ : Type} [Fintype I] [DecidableEq I]
  {d m p k s n : ℕ} {P : I → Test d} {X T : Finset I} {H : Finset (Finset I)}
  {w t u K : ℝ} {B A : Finset J} {F G : J → Finset I} {l : J → ℕ}


def Covers (X : Finset I) (H : Finset (Finset I)) (k : ℕ) (w q : ℝ) :=
  ∃ B : Finset (Finset I × ℕ),
     (∀ i ∈ B,0 < i.2 ∧ i.1.card=k*i.2 ∧ i.1 ⊆ X) ∧
     (∑ i ∈ B,weight w i.2) ≤ q ∧
     ∀ S ∈ H,∃ i ∈ B,i.2 ≤ (S ∩ i.1).card

theorem Covers.finish (D : 4 ≤ d) (a : 0 < k) (hi : ∀ S ∈ H,Strict P S)
    (g : Covers X H k w t) (p : 0 < w) (z : H.Nonempty → w ≤ X.card) (y : t ≤ X.card/w) :
    ∃ V : Finset I, (V.card:ℝ) ≤ repairRate d k*(X.card/w) ∧
      ∀ S ∈ H,∃ i ∈ V,i ∈ S := by
  by_cases u : H.Nonempty
  · obtain ⟨B,c,b,r⟩ := g
    have Z := z u
    obtain ⟨S,m⟩ := u
    obtain ⟨i,f,_⟩ := r S m
    have v := (c i f).2.1.ge.trans (card_le_card (c i f).2.2)
    have x := card_pos.mp ((Nat.mul_pos a (c i f).1).trans_le v)

    exact mixed D x hi (F:=Prod.fst) (l:=Prod.snd) a c p Z (b.trans y) r
  refine ⟨∅,?_,fun S a => (u ⟨S,a⟩).elim⟩
  rw [card_empty,Nat.cast_zero]
  unfold repairRate LocalSample.scale
  positivity

omit [Fintype I] in
theorem Covers.smaller {H' : Finset (Finset I)} (g : Covers X H k w t)
    (c : H' ⊆ H) (b : t ≤ u) : Covers X H' k w u := by
  obtain ⟨B,v,r,h⟩ := g
  exact ⟨B,v,r.trans b,fun S a => h S (c a)⟩

omit [Fintype I] in
theorem Covers.none (X : Finset I) (k : ℕ) (w : ℝ) :
    Covers X ∅ k w 0 := ⟨∅,by simp⟩

omit [Fintype I] in
theorem Covers.join {H' : Finset (Finset I)} (g : Covers X H k w t)
    (g' : Covers X H' k w u) : Covers X (H ∪ H') k w (t+u) := by
  obtain ⟨A,c,b,r⟩ := g
  obtain ⟨B,d,e,z⟩ := g'
  refine ⟨A ∪ B,fun i v => (mem_union.mp v).elim (c i) (d i),?_,?_⟩
  · have y : (∑ i ∈ A ∪ B,weight w i.2)+(∑ i ∈ A ∩ B,weight w i.2) =
        (∑ i ∈ A,weight w i.2)+(∑ i ∈ B,weight w i.2) := sum_union_inter
    have a : 0 ≤ ∑ i ∈ A ∩ B, weight w i.2 := sum_nonneg fun _ _ => (exp_pos _).le
    linarith
  intro S v
  rcases mem_union.mp v with a|a
  · obtain ⟨i,m,s⟩ := r S a
    exact ⟨i,mem_union_left _ m,s⟩
  obtain ⟨i,m,s⟩ := z S a
  exact ⟨i,mem_union_right _ m,s⟩

omit [Fintype I] in
theorem combine [DecidableEq C] (Z : Finset C) (G : C → Finset (Finset I)) (q : C → ℝ)
    (c : ∀ i ∈ Z,Covers X (G i) k w (q i)) :
    Covers X (Z.biUnion G) k w (∑ i ∈ Z,q i) := by
  induction Z using Finset.induction_on with
  | empty => simpa using Covers.none X k w
  | @insert a Z m ih =>
    rw [biUnion_insert,sum_insert m]
    exact (c a (mem_insert_self ..)).join (ih fun i b => c i (mem_insert_of_mem b))

end
end EpsNets3D.Transversals.Raffle
