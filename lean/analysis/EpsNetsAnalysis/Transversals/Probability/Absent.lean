module

public import EpsNetsAnalysis.Transversals.Probability.Detect

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] [DecidableEq I]

def star (i : I) := univ.filter fun e : Triple I => i ∈ e.val

theorem star_card (i : I) :
    (star i).card = (Fintype.card I - 1).choose 2 := by
  let cut := fun e : Triple I => e.val.erase i
  have back (e) (h : e ∈ star i) : insert i (cut e) = e.val := insert_erase (mem_filter.mp h).2
  have inj : Set.InjOn cut ↑(star i) := by
    intro e he f hf eq
    apply Subtype.ext
    rw [←back _ he,←back _ hf,eq]
  have eq : (star i).image cut = (univ.erase i).powersetCard 2 := by
    ext S
    constructor
    · intro h
      obtain ⟨e,a,rfl⟩ := mem_image.mp h
      refine mem_powersetCard.mpr ⟨erase_subset_erase _ (subset_univ _),?_⟩
      rw [show cut e = e.val.erase i by rfl,card_erase_of_mem (mem_filter.mp a).2,e.property]
    intro h
    obtain ⟨sub,c⟩ := mem_powersetCard.mp h
    have n : i ∉ S := fun v => (mem_erase.mp (sub v)).1 rfl
    let e : Triple I := ⟨insert i S,by rw [card_insert_of_notMem n,c]⟩
    exact mem_image.mpr ⟨e,mem_filter.mpr ⟨mem_univ _,mem_insert_self _ _⟩,erase_insert n⟩
  have a := congrArg card eq
  rwa [card_image_of_injOn inj,card_powersetCard,card_erase_of_mem (mem_univ _),card_univ] at a

theorem star_le (i : I) : (star i).card ≤ (Fintype.card I)^2 := by
  rw [star_card]
  exact (Nat.choose_le_pow _ _).trans (Nat.pow_le_pow_left (Nat.sub_le _ _) _)

namespace Experiment
variable (M : Experiment I)

def absent (i : I) (x : I → Bool) : Law (Triple I → Bool) :=
  product fun e => if i ∈ e.val then bern 0 (by norm_num)
    else bern (M.rate x e) (M.rate_ok x e)

theorem absent_same (i : I) {x v : I → Bool} (eq : ∀ j, j ≠ i → x j = v j) :
    M.absent i x = M.absent i v := by
  unfold absent
  congr 1
  funext e
  by_cases h : i ∈ e.val
  · simp [h]
  have a : M.rate x e = M.rate v e := by
    unfold rate Bias.density Bias.signal
    congr 2
    apply prod_congr rfl
    intro j hj
    rw [eq j (by intro t;exact h (t ▸ hj))]
  simp only [ite_eq_right h]
  congr 1

theorem absent_mass (u : M.q ≤ 1/2) (i : I) (x : I → Bool) (y : Triple I → Bool) :
    (1-2*M.q)^(star i).card * (M.absent i x).mass y ≤ (M.given x).mass y := by
  let b e := if i ∈ (e : Triple I).val then (1-2*M.q) else 1
  let P := fun e : Triple I => if i ∈ e.val then bern 0 (by norm_num)
    else bern (M.rate x e) (M.rate_ok x e)
  let Q := fun e => bern (M.rate x e) (M.rate_ok x e)
  have hp (e) : 0 ≤ b e := by unfold b;split <;> linarith
  have eq : (1-2*M.q)^(star i).card = ∏ e, b e := by
    rw [← prod_const,star,prod_filter]
  rw [eq]
  change (∏ e, b e) * (∏ e, (P e).mass (y e)) ≤ ∏ e, (Q e).mass (y e)
  rw [←prod_mul_distrib]
  apply prod_le_prod₀ (fun i _ => mul_nonneg (hp i) ((P i).nonneg _))
  intro e _
  by_cases a : i ∈ e.val
  · cases t : y e
    · simp only [b,P,Q,ite_eq_left a,bern,chance,Bool.false_eq_true,↓reduceIte,sub_zero,mul_one]
      linarith [M.rate_two x e]
    simp only [b,P,Q,ite_eq_left a,bern,chance,↓reduceIte,mul_zero]
    exact (M.rate_ok x e).1
  simp [b,P,Q,a]

end Experiment

end
end EpsNets3D.Transversals.Prob
