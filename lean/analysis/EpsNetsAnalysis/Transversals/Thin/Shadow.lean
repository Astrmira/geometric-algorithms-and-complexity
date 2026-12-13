module

public import EpsNetsAnalysis.Transversals.Thin.Product
public import EpsNetsAnalysis.Transversals.Thin.Views

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

theorem keep_many (l : 0 ≤ p) (h : p ≤ 1) (k : ℕ) :
    1-k*p ≤ (1-p)^k := by
  induction k with
  | zero => simp
  | succ k ih =>
    rw [pow_succ,Nat.cast_succ]
    have e := mul_le_mul_of_nonneg_right ih (sub_nonneg.mpr h)
    linarith only [e,mul_nonneg (Nat.cast_nonneg (α:=ℝ) k) (mul_nonneg l l)]

variable [Fintype X]

theorem one_side (a : B ∈ sides M I k) (l : 0 ≤ p) (h : p ≤ 1) (u : (k:ℝ)*p ≤ 1/2) :
    p^2/2 ≤ event I p (fun S => B ∈ exactRows M S 2) := by
  obtain ⟨b,E,v,s⟩ := mem_filter.mp a
  have e := mem_filter.mp v
  have q := (mem_powersetCard.mp b).2
  have t := exact_pick s (sub e.1) p
  have c : (E \ B).card ≤ k := (card_le_card sdiff_subset).trans e.2
  have r : 1/2 ≤ (1-p)^(E \ B).card := by
    apply le_trans _ (keep_many l h _)
    linarith only [u,mul_le_mul_of_nonneg_right (Nat.cast_le.mpr c) l]
  rw [q] at t
  refine le_trans ?_ (le_trans t.ge (show event I p (fun S => E ∩ S = B) ≤ _ from ?_))
  · linarith only [mul_le_mul_of_nonneg_left r (sq_nonneg p)]
  apply avg_mono l h
  intro S j
  by_cases w : E ∩ S = B
  · have m : B ∈ exactRows M S 2 := mem_filter.mpr ⟨w ▸ view_cut e.1 j,q⟩
    simp [w,m]
  simp only [ite_eq_right w]
  split <;> norm_num

omit [Fintype X] in
theorem filter_to {α : Type} (T B : Finset α) :
    @Finset.filter α (fun x => x ∈ B) (fun _ => Classical.propDecidable _) T ⊆ B := by
  intro x h
  exact (@Finset.mem_filter α (fun x => x ∈ B) (fun _ => Classical.propDecidable _) T x).mp h |>.2

theorem Simple.shadow (g : Simple M L) (I : Finset V) (a : 0 < k) :
    (sides M I k).card ≤ 4*L*k*I.card := by
  let p := 1/(2*(k:ℝ))
  have t : 0 < p := by unfold p; positivity
  have v : (1:ℝ) ≤ k := by exact_mod_cast a
  have h : p ≤ 1 := (div_le_one (by positivity : 0 < 2*(k:ℝ))).mpr (by linarith)
  have r : (k:ℝ)*p = 1/2 := by unfold p; field_simp
  let W := sides M I k
  have b : (W.card:ℝ)*(p^2/2) ≤ L*(I.card*p) := by
    calc
      _ = ∑ _ ∈ W, p^2/2 := by rw [sum_const,nsmul_eq_mul]
      _ ≤ ∑ B ∈ W, event I p (fun S => B ∈ exactRows M S 2) :=
        sum_le_sum fun _ m => one_side m t.le h r.le
      _ ≤ avg I p (fun S => L*(S.card:ℝ)) := by
        rw [←avg_count I p W (fun B S => B ∈ exactRows M S 2)]
        apply avg_mono t.le h
        intro S _
        norm_cast
        refine (card_le_card ?_).trans (g.pairs S)
        exact filter_to _ _
      _ = _ := by rw [avg_mul,avg_size]
  have e : (W.card:ℝ) ≤ 4*L*(k:ℝ)*I.card := by
    apply le_of_mul_le_mul_right _ (show 0 < p^2/2 by positivity)
    linarith only [b,congrArg ((L:ℝ)*I.card*p*·) r]
  exact_mod_cast e

end
end EpsNets3D.Transversals.Thin
