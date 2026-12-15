module

public import EpsNetsAnalysis.Transversals.Raffle.Hits

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}

open Raffle Prob Shallow
variable [Fintype I] [DecidableEq I] {d : ℕ} {P : I → Test d}
  {S : J → Finset I} {U : Finset J} {C q : ℝ}


variable {H H' : ℕ → Finset J} {cost : ℕ → ℝ}

/-- 各频带允许分别选择强网，计费时先乘以频带左端点，再对同一输入求和。 -/
def Budget (S : J → Finset I) (H : ℕ → Finset J) (L : ℕ) (M C : ℝ) :=
  ∃ cost : ℕ → ℝ,M*(∑ i ∈ range L,cost i) ≤ C ∧
    ∀ i ∈ range L,Raffle.Linear S (H i) (2^i) (cost i)

omit [Fintype I] [DecidableEq I] in
theorem Budget.mono (a : Budget S H L M C) (f : ∀ i ∈ range L,H' i ⊆ H i)
    (u : C ≤ q) : Budget S H' L M q := by
  obtain ⟨b,r,g⟩ := a
  refine ⟨b,r.trans u,?_⟩
  intro i m
  obtain ⟨V,y,t⟩ := g i m
  exact ⟨V,y,fun j z => t j (f i m z)⟩

omit [Fintype I] [DecidableEq I] in
theorem Budget.empty (S : J → Finset I) (L : ℕ) (M : ℝ) :
    Budget S (fun _ => ∅) L M 0 :=
  ⟨fun _ => 0,by simp,fun _ _ => ⟨∅,by simp⟩⟩

omit [Fintype I] in
theorem Budget.union [DecidableEq J] (a : Budget S H L M C) (b : Budget S H' L M q) :
    Budget S (fun i => H i ∪ H' i) L M (C+q) := by
  obtain ⟨c,t,f⟩ := a
  obtain ⟨r,u,g⟩ := b
  refine ⟨fun i => c i+r i,?_,?_⟩
  · rw [sum_add_distrib,mul_add];exact add_le_add t u
  intro i m
  have e : (0:ℝ) < 2^i := by positivity
  apply (((f i m).hits e).join ((g i m).hits e)).linear e.le
  rw [←add_div,mul_div_cancel₀ _ e.ne']

omit [Fintype I] in
theorem Budget.collect {α : Type} [DecidableEq α] [DecidableEq J] (Y : Finset α)
    (A : α → ℕ → Finset J) (c : α → ℝ)
    (a : ∀ x ∈ Y,Budget S (A x) L M (c x)) :
    Budget S (fun i => Y.biUnion (fun x => A x i)) L M (∑ x ∈ Y,c x) := by
  induction Y using Finset.induction_on with
  | empty => simpa using Budget.empty S L M
  | @insert x Y m ih =>
    simp only [biUnion_insert,sum_insert m]
    exact (a _ (mem_insert_self ..)).union (ih fun _ f => a _ (mem_insert_of_mem f))

omit [Fintype I] [DecidableEq I] in
theorem Budget.constant (f : ∀ i ∈ range L,Raffle.Linear S (H i) (2^i) C)
    (t : M*(L*C) ≤ q) : Budget S H L M q :=
  ⟨fun _ => C,by simpa only [sum_const,card_range,nsmul_eq_mul] using t,f⟩

omit [Fintype I] [DecidableEq I] in
theorem increase (a : Raffle.Linear S U (w/q) C) (u : 0 < q) :
    Raffle.Linear S U w (q*C) := by
  obtain ⟨V,h,y⟩ := a
  rw [div_mul_eq_mul_div,div_le_iff₀' u] at h
  exact ⟨V,h,y⟩

end
end EpsNets3D.Transversals.TimeGrid
