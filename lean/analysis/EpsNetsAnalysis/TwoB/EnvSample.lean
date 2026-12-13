module

public import EpsNetsAnalysis.TwoB.Half
public import Mathlib.Data.Finset.SymmDiff

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


open scoped symmDiff
variable {V : Type} [Fintype V]

/-- 只在每个见证点上保留两名胜者中的一名。 -/
def Switch (E F S : Finset V) : Prop :=
  ∃ i j, i ≠ j ∧ E ∩ S = {i} ∧ F ∩ S = {j}

def toggle (A : Finset V) : Finset V ≃ Finset V where
  toFun S := S ∆ A
  invFun S := S ∆ A
  left_inv S := by ext i; simp only [mem_symmDiff]; tauto
  right_inv S := by ext i; simp only [mem_symmDiff]; tauto

theorem miss_toggle (E B : Finset V) :
    avg (fun S => miss E (S ∆ B)) = 1/2^E.card := by
  rw [← avg_miss]
  apply congrArg (fun x : ℝ => x/2^Fintype.card V)
  exact Fintype.sum_equiv (toggle B) _ (miss E) (fun _ => rfl)


omit [Fintype V] in
theorem switch_of_avoid {E F S : Finset V} {i j : V} (a : i ∈ E) (b : j ∈ F)
    (p : i ∉ F) (q : j ∉ E) (h : Disjoint (E ∪ F) (S ∆ {i,j})) :
    Switch E F S := by
  have check (x : V) (g : x ∈ E ∪ F) : x ∈ S ↔ x = i ∨ x = j := by
    have d := disjoint_left.mp h g
    simp only [mem_symmDiff,mem_insert,mem_singleton] at d
    tauto
  refine ⟨i,j,fun e => p (e.symm ▸ b),?_,?_⟩
  · ext x
    by_cases xE : x ∈ E
    · simp only [mem_inter,mem_singleton,xE,check x (mem_union_left _ xE),true_and]
      have hne : x ≠ j := by rintro rfl; contradiction
      tauto
    · have hne : x ≠ i := by rintro rfl; contradiction
      simp [xE,hne]
  · ext x
    by_cases xF : x ∈ F
    · simp only [mem_inter,mem_singleton,xF,check x (mem_union_right _ xF),true_and]
      have hne : x ≠ i := by rintro rfl; contradiction
      tauto
    · have hne : x ≠ j := by rintro rfl; contradiction
      simp [xF,hne]

theorem switch_avg {E F : Finset V} (a : E.card = 2) (b : F.card = 2) (ne : E ≠ F) :
    (1:ℝ)/16 ≤ avg (fun S => if Switch E F S then 1 else 0) := by
  obtain ⟨i,h,p⟩ := not_subset.mp
    (show ¬ E ⊆ F from fun e => ne (eq_of_subset_of_card_le e (by omega)))
  obtain ⟨j,g,q⟩ := not_subset.mp
    (show ¬ F ⊆ E from fun e => ne.symm (eq_of_subset_of_card_le e (by omega)))
  have u : (E ∪ F).card ≤ 4 := (card_union_le E F).trans (by omega)
  have v : (1:ℝ)/16 ≤ 1/2^(E ∪ F).card := by
    apply one_div_le_one_div_of_le (by positivity)
    exact le_trans (pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) u) (by norm_num)
  rw [← miss_toggle _ ({i,j} : Finset V)] at v
  apply v.trans
  apply avg_mono
  intro S
  unfold miss
  by_cases e : Disjoint (E ∪ F) (S ∆ {i,j})
  · simp [e,switch_of_avoid h g p q e]
  · simp only [e,↓reduceIte]
    split <;> norm_num

/-- 对任意预排的一组不同双点迹对，存在同一批列产生常数比例的严格换名。 -/
theorem switches {I : Type} [Fintype I] (E F : I → Finset V)
    (a : ∀ i, (E i).card = 2) (b : ∀ i, (F i).card = 2) (d : ∀ i, E i ≠ F i) :
    ∃ (S : Finset V) (L : Finset I), Fintype.card I ≤ 16*L.card ∧
      ∀ i ∈ L, Switch (E i) (F i) S := by
  let g (S : Finset V) := univ.filter (fun i : I => Switch (E i) (F i) S)
  obtain ⟨S,_,h⟩ := exists_max_image univ (fun S => (g S).card) univ_nonempty
  refine ⟨S,g S,?_,fun i hi => (mem_filter.mp hi).2⟩
  have u := sum_le_sum (s := univ) (fun i _ => switch_avg (a i) (b i) (d i))
  rw [sum_const,card_univ,nsmul_eq_mul,← avg_sum] at u
  simp only [sum_boole] at u
  have p : avg (fun R => ((g R).card : ℝ)) ≤ ((g S).card : ℝ) := by
    exact le_trans (avg_mono (g := fun _ => ((g S).card:ℝ))
      fun R => by exact_mod_cast h R (mem_univ _)) (avg_const _).le
  have v : (Fintype.card I : ℝ) ≤ 16*(g S).card := by
    unfold g at *
    linarith only [u,p]
  exact_mod_cast v

theorem ordered_rows {X : Type} [Fintype X] (z : X → ℝ) (hz : Function.Injective z) :
    ∃ u : Fin (Fintype.card X) → X, StrictMono (z ∘ u) := by
  let T := univ.image z
  have n : T.card = Fintype.card X := by
    simp [T,card_image_of_injective _ hz]
  have mem (i) : T.orderEmbOfFin n i ∈ univ.image z := orderEmbOfFin_mem _ _ i
  choose u hu using fun i => mem_image.mp (mem i)
  refine ⟨u,fun i j lt => ?_⟩
  rw [Function.comp_apply, Function.comp_apply,(hu i).2,(hu j).2]
  exact (T.orderEmbOfFin n).strictMono lt

theorem intervals {X : Type} [Fintype X] (z : X → ℝ) (hz : Function.Injective z)
    (E : X → Finset V) (u : ∀ x, (E x).card = 2) (e : Function.Injective E) :
    ∃ (S : Finset V) (I : Finset (X × X)),
      Fintype.card X ≤ 16*I.card+1 ∧
      (∀ p ∈ I, z p.1 < z p.2 ∧ Switch (E p.1) (E p.2) S) ∧
      ∀ p ∈ I, ∀ q ∈ I, p ≠ q → z p.2 ≤ z q.1 ∨ z q.2 ≤ z p.1 := by
  obtain ⟨f,inc⟩ := ordered_rows z hz
  let n := Fintype.card X
  let a (i : Fin (n-1)) : Fin n := ⟨i.val,by omega⟩
  let b (i : Fin (n-1)) : Fin n := ⟨i.val+1,by omega⟩
  have l (i) : a i < b i := by exact Nat.lt_succ_self i.val
  have fi : Function.Injective f := fun i j v => inc.injective (congrArg z v)
  obtain ⟨S,L,h,g⟩ := switches (fun i => E (f (a i))) (fun i => E (f (b i)))
    (fun _ => u _) (fun _ => u _) (fun i => e.ne (fi.ne (l i).ne))
  let v (i) := (f (a i),f (b i))
  have vi : Function.Injective v := fun _ _ eq => Fin.ext
    (congrArg (@Fin.val n) (fi (congrArg Prod.fst eq)))
  refine ⟨S,L.image v,?_,?_,?_⟩
  · rw [card_image_of_injective _ vi]
    rw [Fintype.card_fin] at h
    unfold n at h
    omega
  · intro p hp
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hp
    exact ⟨inc (l i),g i hi⟩
  · intro p hp q hq ne
    obtain ⟨i,_,rfl⟩ := mem_image.mp hp
    obtain ⟨j,_,rfl⟩ := mem_image.mp hq
    have d : i ≠ j := fun h => ne (congrArg v h)
    rcases lt_or_gt_of_ne d with ij|ij
    · exact .inl (inc.monotone (show b i ≤ a j from ij))
    · exact .inr (inc.monotone (show b j ≤ a i from ij))

end
end EpsNets3D.TwoB
