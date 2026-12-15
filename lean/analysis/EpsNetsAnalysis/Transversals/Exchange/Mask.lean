module

public import EpsNetsAnalysis.Transversals.Exchange.Tails

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A : Type} [Fintype A]

theorem count_small (z : A → Bool) : count z ≤ Fintype.card A := by
  rw [count_card]
  exact_mod_cast card_le_univ _

theorem mask_embed {x y : Fin q → Bool} (h : count x ≤ count y) :
    ∃ π : Equiv.Perm (Fin q), ∀ i,x i = true → y (π i) = true := by
  rw [count_card,count_card,Nat.cast_le] at h
  obtain ⟨U,u,e⟩ := exists_subset_card_eq h
  let S := univ.filter fun i => x i=true
  let g : ↥S ≃ ↥U := Finset.equivOfCardEq e.symm
  let f : {i // i ∉ S} ≃ {i // i ∉ U} := Fintype.equivOfCardEq (by
    rw [Fintype.card_subtype_compl,Fintype.card_subtype_compl,Fintype.card_coe,
      Fintype.card_coe]
    exact congrArg (fun t => Fintype.card (Fin q) - t) e.symm)
  refine ⟨Equiv.subtypeCongr g f,?_⟩
  intro i v
  have a : i ∈ S := mem_filter.mpr ⟨mem_univ _,v⟩
  have j : Equiv.subtypeCongr g f i = g ⟨i,a⟩ := by
    simp [Equiv.subtypeCongr,a]
  rw [j]
  exact (mem_filter.mp (u (g ⟨i,a⟩).property)).2

variable [DecidableEq A]

theorem count_mean (h : 0 ≤ t ∧ t ≤ 1) :
    (product (fun _ : A => bern _ h)).avg count = Fintype.card A*t := by
  unfold count
  rw [Law.avg_sum _ univ (fun i (z : A → Bool) => obs (z i))]
  have a (i : A) : (product (fun _ : A => bern _ h)).avg (fun z => obs (z i)) = t := by
    rw [at_one _ _ obs,bern_avg]
    simp [obs]
  simp only [a,sum_const,card_univ,nsmul_eq_mul]

theorem enough_mask (a : 0 < q) (h : 0 ≤ t ∧ t ≤ 1) (z : Fin q → Bool)
    (e : (q:ℝ)*t=2*count z) :
    1/(q:ℝ) ≤ (product (fun _ : Fin q => bern _ h)).pr (fun y => count z ≤ count y) := by
  let P := product (fun _ : Fin q => bern _ h)
  let G := fun y : Fin q → Bool => count z ≤ count y
  have l : (1:ℝ) ≤ q := by exact_mod_cast a
  rw [div_le_iff₀ (by positivity),mul_comm]
  by_cases c : count z = 0
  · have r : P.pr G = 1 := by
      have j (x) : G x := c.le.trans (count_pos x)
      simp [Law.pr,j]
    change 1 ≤ q * P.pr G
    rwa [r,mul_one]
  have b : 1 ≤ count z := by
    rw [count_card] at c ⊢
    have u : 0 < #{i | z i = true} := Nat.pos_of_ne_zero (by exact_mod_cast c)
    exact_mod_cast u
  have g : P.avg count ≤ count z + q*P.pr G := by
    rw [Law.pr,←Law.avg_mul,←P.avg_const (count z),←Law.avg_add]
    apply Law.avg_le
    intro x
    split
    · have i := count_small x
      rw [Fintype.card_fin] at i
      linarith only [i,b]
    next u =>
      simpa using (not_le.mp u).le
  have eq := count_mean (A:=Fin q) h
  rw [Fintype.card_fin,e] at eq
  change 1 ≤ q * P.pr G
  linarith only [b,g,show P.avg count = 2*count z from eq]

end
end EpsNets3D.Transversals.Exchange
