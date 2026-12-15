module

public import EpsNetsAnalysis.Transversals.Lines.Mean

@[expose] public section

namespace EpsNets3D.Transversals.Lines
noncomputable section
open scoped Classical
open Finset

open Prob Real Filter Topology
variable {A E : Type} [Fintype A] [DecidableEq A] [Fintype E] [DecidableEq E]
  {m n k : ℕ} {x y z : ℝ}

variable {F : E → Finset A} {D : ℕ}

def retained (P : A → Bool) := univ.filter fun i => P i=true

omit [DecidableEq E] in
theorem weighted_sum (h : Regular F k D) (W : Finset E) (P : A → Bool) :
    (∑ i, weights (k:=k) (D:=D) F W i*(obs (P i)-1/4)) =
    ∑ j ∈ W,scale k D * (((F j ∩ retained P).card:ℝ)-k/4) := by
  unfold weights
  simp_rw [sum_mul]
  rw [sum_comm]
  apply sum_congr rfl
  intro j _
  have t : F j ∩ retained P = (F j).filter (fun i => P i=true) := by ext;simp [retained]
  simp only [ite_mul,zero_mul,←sum_filter,filter_mem_eq_inter,univ_inter,←mul_sum]
  rw [sum_sub_distrib,sum_const,nsmul_eq_mul,h.size,t]
  simp [obs,div_eq_mul_inv]

omit [DecidableEq E] in
theorem strongest (F : E → Finset A) (k D : ℕ) (S : A → Bool) :
    ∃ W ⊆ useful F S, ∀ V ⊆ useful F S,
      potential (weights (k:=k) (D:=D) F V) ≤ potential (weights (k:=k) (D:=D) F W) := by
  obtain ⟨W,u,e⟩ := exists_max_image (useful F S).powerset
    (fun U => potential (weights (k:=k) (D:=D) F U)) (powerset_nonempty _)
  exact ⟨W,mem_powerset.mp u,fun V h => e _ (mem_powerset.mpr h)⟩

/-- 被抽中的格点数可以变化，未抽中的编号以后放到所有指定条带之外。 -/
theorem Regular.avoid [Nonempty A] (h : Regular F k D) :
    ∃ T : Finset A, ∀ U ⊆ T, 131072*U.card ≤ Fintype.card A →
      ∃ j, Disjoint (F j) U ∧ k < 4*(F j ∩ T).card := by
  choose W u a using strongest F k D
  obtain ⟨P,b⟩ := avoid_weights (fun S => weights (k:=k) (D:=D) F (W S))
    (fun S => weights_nonneg F (W S)) _ h.mean
  refine ⟨retained P,?_⟩
  intro U e v
  let S : A → Bool := fun i => decide (i ∈ U)
  have m : Lines.size S ≤ (Fintype.card A:ℝ)/131072 := by
    have l : Lines.size S=(U.card:ℝ) := by simp [Lines.size,S,obs]
    rw [l,le_div_iff₀ (by norm_num)]
    rw [mul_comm]
    exact_mod_cast v
  have g : useful F P ⊆ useful F S := by
    intro j f
    have q := (mem_filter.mp f).2
    refine mem_filter.mpr ⟨mem_univ _,?_⟩
    intro i w
    have i0 : i ∉ U := fun z => Bool.false_ne_true ((q _ w).symm.trans (mem_filter.mp (e z)).2)
    simp [S,i0]
  have t := a S _ g
  simp only [potential,weights_on] at t
  have l := b S m t
  rw [weighted_sum h] at l
  by_contra! n
  apply l.not_ge
  apply sum_nonpos
  intro j v
  have d : Disjoint (F j) U := by
    apply disjoint_left.mpr
    intro i hi hu
    have r := (mem_filter.mp (u S v)).2 i hi
    simp [S,hu] at r
  apply mul_nonpos_of_nonneg_of_nonpos (by unfold scale;positivity)
  rw [sub_nonpos,le_div_iff₀ (by norm_num),mul_comm]
  exact_mod_cast n j d

end
end EpsNets3D.Transversals.Lines
