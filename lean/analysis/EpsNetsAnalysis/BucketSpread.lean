module

public import EpsNetsAnalysis.ForbiddenGrid
public import EpsNetsAnalysis.BinaryAspect

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


/-- 实数密度版本，允许任意删行与任意保列相关。 -/
theorem real_density {d h : ℕ} {δ : ℝ} {E : Finset Label} {S : Finset Cell}
    (hh : 1 ≤ h) (pos : 0 < δ) (small : δ ≤ 1) (sub : E ⊆ labels d) (hs : S ⊆ cells d)
    (dense : δ*4^d ≤ S.card) (depth : C h * (lg (1/δ) + 2) ≤ d)
    (del : (K h : ℝ)*E.card ≤ (δ/2)^(4^h)*(labels d).card) :
    Induced h d S E := by
  obtain ⟨k,low,hi⟩ := exists_nat_pow_near (x := 1/δ) (y := (2:ℝ))
    ((le_div_iff₀ pos).mpr (by simpa using small)) (by norm_num)
  have e := lg_mono (by positivity) low
  rw [lg_pow] at e
  have a : C h * (k+1+1) ≤ d := by
    have u : (C h : ℝ)*((k:ℝ)+1+1) ≤ d :=
      (mul_le_mul_of_nonneg_left (by linarith : (k:ℝ)+1+1 ≤ lg (1/δ)+2)
        (Nat.cast_nonneg _)).trans depth
    exact_mod_cast u
  have b : 4^d ≤ 2^(k+1)*S.card := by
    have v : 1 ≤ (2:ℝ)^(k+1)*δ := ((div_lt_iff₀ pos).mp hi).le
    have w : (4:ℝ)^d ≤ 2^(k+1)*S.card := by
      linarith only [mul_le_mul_of_nonneg_right v (by positivity : 0 ≤ (4:ℝ)^d),
        mul_le_mul_of_nonneg_left dense (by positivity : 0 ≤ (2:ℝ)^(k+1))]
    exact_mod_cast w
  apply dyadic_density hh sub hs b a
  have v := (le_div_iff₀ pos).mp low
  have w : (2:ℝ)^(k+1)*(δ/2) ≤ 1 := by rw [pow_succ]; linarith
  have u : (2:ℝ)^(4^h*(k+1))*(δ/2)^(4^h) ≤ 1 := by
    rw [Nat.mul_comm,pow_mul,← mul_pow]
    exact pow_le_one₀ (by positivity) w
  have l : (K h : ℝ)*2^(4^h*(k+1))*E.card ≤ (labels d).card := by
    linarith only [mul_le_mul_of_nonneg_left del (by positivity : 0 ≤ (2:ℝ)^(4^h*(k+1))),
      mul_le_mul_of_nonneg_right u (Nat.cast_nonneg (labels d).card)]
  exact_mod_cast l

theorem dense_forbidden :
    ∃ h : ℕ, 1 ≤ h ∧ ∀ {d : ℕ} {δ : ℝ} {E : Finset Label} {S : Finset Cell},
      0 < δ → δ ≤ 1 → E ⊆ labels d → S ⊆ cells d →
      δ*4^d ≤ S.card → C h * (lg (1/δ) + 2) ≤ d →
      (K h : ℝ)*E.card ≤ (δ/2)^(4^h)*(labels d).card → ¬ OneBucket d S E := by
  obtain ⟨h,hh,no⟩ := forbidden
  exact ⟨h,hh,fun a b c d e f g => no (real_density hh a b c d e f g)⟩

/-- 当深度至少为 L(r+1) 时，超过 2^r 个桶才可能覆盖。各桶可独立重布全部点。 -/
def Many (L : ℕ) := ∀ {d r : ℕ}, L*(r+1) ≤ d → ∀ {ι : Type} (J : Finset ι)
  (T : ι → Finset Cell), (∀ q ∈ cells d, ∃ j ∈ J, q ∈ T j) →
    (∀ j ∈ J, OneBucket d (T j) ∅) → 2^r < J.card

theorem many_buckets : ∃ L, 1 ≤ L ∧ Many L := by
  obtain ⟨h,hh,no⟩ := forbidden
  refine ⟨C h,Nat.succ_le_of_lt (by unfold C; positivity),?_⟩
  intro d r depth ι J T cov rep
  by_contra! le
  have ne : (cells d).Nonempty := card_pos.mp (by rw [cells_card]; positivity)
  obtain ⟨j,hj,s⟩ := fraction (cells d) J (fun j q => q ∈ T j) cov ne
  let S := (cells d).filter fun q => q ∈ T j
  have u : (cells d).card ≤ J.card*S.card := by
    convert s using 3
    ext z
    simp [S]
  have e : 4^d ≤ 2^r*S.card := (cells_card d).symm.le.trans (u.trans (Nat.mul_le_mul_right S.card le))
  apply no (dyadic_density hh (empty_subset (labels d)) (filter_subset _ _ : S ⊆ cells d)
    e depth (by simp))
  obtain ⟨t,x,F,ht,geo,fat⟩ := rep j hj
  exact ⟨t,x,F,ht,fun q hq => geo q (mem_filter.mp hq).2,fun q hq => fat q (mem_filter.mp hq).2⟩

private theorem band {s v : ℝ} {m : ℕ} (hm : 1 ≤ m) (_hs : 0 < s)
    (lo : s ≤ v) (hi : v ≤ 2^m*s) :
    ∃ j < m, 2^j*s ≤ v ∧ v ≤ 2*(2^j*s) := by
  induction m with
  | zero => omega
  | succ m ih =>
    by_cases h : 2^m*s ≤ v
    · exact ⟨m,Nat.lt_succ_self _,h,by simpa [pow_succ',mul_assoc] using hi⟩
    have hp : 1 ≤ m := by
      by_contra! e
      exact h (by simpa [show m = 0 by omega] using lo)
    obtain ⟨j,u,w⟩ := ih hp (not_le.mp h).le
    exact ⟨j,by omega,w⟩

/-- 每个单次实现的半轴比跨度严格超过 2^(2^r)。 -/
theorem Many.spread {L d r : ℕ} (h : Many L) (depth : L*(r+1) ≤ d)
    {x : Label → Plane} {F : Cell → Oval} (geo : Realizes d (cells d) ∅ x F) :
    ∃ u ∈ cells d, ∃ v ∈ cells d,
      (2:ℝ)^(2^r)*((F u).a/(F u).b) < (F v).a/(F v).b := by
  let f := fun q => (F q).a / (F q).b
  obtain ⟨u,hu,min⟩ := exists_min_image (cells d) f (card_pos.mp (by rw [cells_card]; positivity))
  have pos : 0 < f u := div_pos (F u).a_pos (F u).b_pos
  refine ⟨u,hu,?_⟩
  by_contra! small
  let s := fun j : ℕ => 2^j*f u
  let T := fun j => (cells d).filter (fun q => s j ≤ f q ∧ f q ≤ 2*s j)
  have lt : 2^r < (range (2^r)).card := by
    apply h depth _ T
    · intro q hq
      obtain ⟨j,hj,w⟩ := band (m := 2^r) (Nat.succ_le_of_lt (by positivity))
        pos (min q hq) (small q hq)
      exact ⟨j,mem_range.mpr hj,mem_filter.mpr ⟨hq,w⟩⟩
    intro j _
    refine ⟨s j,x,F,by unfold s; positivity,fun q hq => geo q (mem_filter.mp hq).1,?_⟩
    intro q hq
    obtain ⟨a,b⟩ := (mem_filter.mp hq).2
    exact ⟨(le_div_iff₀ (F q).b_pos).mp a,(div_le_iff₀ (F q).b_pos).mp b⟩
  simp at lt

end
end EpsNets3D.DenseGrid
