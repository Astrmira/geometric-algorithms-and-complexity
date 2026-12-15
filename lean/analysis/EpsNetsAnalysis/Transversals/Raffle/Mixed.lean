module

public import EpsNetsAnalysis.Transversals.Raffle.Trials

@[expose] public section

namespace EpsNets3D.Transversals.Raffle
noncomputable section
open scoped Classical
open Finset

open Prob Shallow LocalSample Real
variable {I J C κ : Type} [Fintype I] [DecidableEq I]
  {d m p k s n : ℕ} {P : I → Test d} {X T : Finset I} {H : Finset (Finset I)}
  {w t u K : ℝ} {B A : Finset J} {F G : J → Finset I} {l : J → ℕ}


def repairRate (d k : ℕ) := 129+LocalSample.scale d k*|upper d k|

theorem failures (D : 4 ≤ d) (h : X.Nonempty) (hi : ∀ S ∈ H,Strict P S)
    (b : 0 < k) (v : ∀ i ∈ B,0 < l i ∧ (F i).card=k*l i ∧ F i ⊆ X) (e : 0 < w)
    (cap : (∑ i ∈ B,weight w (l i)) ≤ X.card/w) (len : 128*X.card/w ≤ m) :
    ∃ (x : Word I m) (Z : Finset J), Z ⊆ B ∧ (Z.card:ℝ) ≤ LocalSample.scale d k*(X.card/w) ∧
      ∀ j ∈ B,j ∉ Z → ∀ S ∈ H,l j ≤ (S ∩ F j).card → ∃ i,x i ∈ S := by
  let μ := onSet X h
  let bad := fun j => Miss (m:=m) μ (H.image fun S => S ∩ F j) ((l j:ℝ)/X.card)
  have c (j) (y : j ∈ B) : (iid m μ).pr (bad j) ≤ LocalSample.scale d k * weight w (l j) :=
    trial (by omega : 0 < d) h hi (v j y).1 b (v j y).2.1 (v j y).2.2 e len
  obtain ⟨x,r⟩ := expectation (iid m μ) B bad (fun j => LocalSample.scale d k*weight w (l j)) c
  rw [←mul_sum] at r
  refine ⟨x,B.filter (fun j => bad j x),filter_subset ..,
    r.trans (mul_le_mul_of_nonneg_left cap (by unfold LocalSample.scale;positivity)),?_⟩
  intro j t n S p z
  by_contra! no
  apply n
  refine mem_filter.mpr ⟨t,_,mem_image_of_mem _ p,?_,?_⟩
  · rw [show μ=onSet X h from rfl,uniform_on h (inter_subset_right.trans (v j t).2.2)]
    exact div_le_div_of_nonneg_right (Nat.cast_le.mpr z) (Nat.cast_nonneg _)
  exact eq_empty_iff_forall_notMem.mpr fun i r => no i (mem_inter.mp (panel_in.mp r)).1

theorem mixed (D : 4 ≤ d) (h : X.Nonempty) (hi : ∀ S ∈ H,Strict P S)
    (b : 0 < k) (v : ∀ i ∈ B,0 < l i ∧ (F i).card=k*l i ∧ F i ⊆ X) (e : 0 < w)
    (t : w ≤ X.card) (cap : (∑ i ∈ B,weight w (l i)) ≤ X.card/w)
    (cov : ∀ S ∈ H, ∃ i ∈ B,l i ≤ (S ∩ F i).card) :
    ∃ V : Finset I, (V.card:ℝ) ≤ repairRate d k*(X.card/w) ∧
      ∀ S ∈ H,∃ i ∈ V,i ∈ S := by
  let y := 128*X.card/w
  have y0 : 0 ≤ y := by unfold y;positivity
  obtain ⟨x,Z,z,j,u⟩ := failures D h hi b v e cap (Nat.le_ceil y)
  choose! V c r using fun i a => repair D P (v i (z a)).1 b (v i (z a)).2.1
  let R := univ.image x
  let Y := Z.biUnion V
  refine ⟨R ∪ Y,?_,?_⟩
  · have a : (R.card:ℝ) ≤ y+1 := by
      apply le_trans _ (Nat.ceil_lt_add_one y0).le
      exact_mod_cast (card_image_le (f:=x) (s:=univ)).trans_eq (by simp)
    have f : (Y.card:ℝ) ≤ LocalSample.scale d k*(X.card/w) * |upper d k| := by
      apply le_trans _ (mul_le_mul_of_nonneg_right j (abs_nonneg _))
      apply le_trans (Nat.cast_le.mpr (card_biUnion_le (s:=Z) (t:=V)))
      rw [Nat.cast_sum]
      apply (sum_le_sum (s:=Z) (fun i m => (c i m).trans (le_abs_self _))).trans
      rw [sum_const,nsmul_eq_mul]
    apply le_trans (Nat.cast_le.mpr (card_union_le R Y))
    rw [Nat.cast_add]
    apply (add_le_add a f).trans
    unfold y repairRate
    rw [mul_div_assoc]
    linarith only [(one_le_div e).mpr t]
  intro S p
  obtain ⟨i,m,q⟩ := cov S p
  by_cases g : i ∈ Z
  · obtain ⟨o,a,b⟩ := r i g S (hi S p) q
    exact ⟨o,mem_union_right _ (mem_biUnion.mpr ⟨i,g,a⟩),b⟩
  obtain ⟨o,a⟩ := u i m g S p q
  exact ⟨x o,mem_union_left _ (mem_image_of_mem _ (mem_univ o)),a⟩

end
end EpsNets3D.Transversals.Raffle
