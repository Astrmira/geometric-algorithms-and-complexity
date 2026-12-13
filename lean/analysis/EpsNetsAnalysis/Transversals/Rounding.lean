module

public import EpsNetsAnalysis.Transversals.Rectangles
public import Mathlib.Analysis.SpecialFunctions.Log.Basic
public import Mathlib.Tactic.FieldSimp

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

def Packed (A : Family) : Prop :=
  ∀ R ∈ A, ∀ Q ∈ A, R ≠ Q → Disjoint R Q

def packing (A : Family) : ℕ := (A.powerset.filter Packed).sup card

def costs (A : Family) : Set ℝ :=
  {r | ∃ (S : Finset Point) (w : Point → ℝ), Covers A S w ∧ (∑ x ∈ S, w x) = r}

def fractional (A : Family) : ℝ := sInf (costs A)

def piercing (A : Family) : ℕ := sInf {k | ∃ U : Finset Point, Hits A U ∧ U.card = k}

def residual (A : Family) (U : Finset Point) : Family :=
  A.filter fun R => ¬ ∃ x ∈ U, x ∈ R

theorem hits_exist (A : Family) (ha : Valid A) : ∃ U, Hits A U := by
  have all : ∀ R : Set Point, ∃ x : Point, R ∈ A → x ∈ R := by
    intro R
    by_cases h : R ∈ A
    · obtain ⟨x,hx⟩ := (ha R h).2
      exact ⟨x,fun _ => hx⟩
    · exact ⟨0,fun e => (h e).elim⟩
  choose f hf using all
  exact ⟨A.image f,fun R hR => ⟨f R,mem_image_of_mem _ hR,hf R hR⟩⟩

theorem costs_nonempty (A : Family) (ha : Valid A) : (costs A).Nonempty := by
  obtain ⟨U,hu⟩ := hits_exist A ha
  refine ⟨_,U,fun _ => 1,⟨fun _ _ => zero_le_one,?_⟩,rfl⟩
  intro R hr
  obtain ⟨x,hx,h⟩ := hu R hr
  exact single_le_sum (f := fun _ => (1:ℝ)) (fun _ _ => zero_le_one) (mem_filter.mpr ⟨hx,h⟩)

theorem cost_unit {A : Family} {r : ℝ} (ha : A.Nonempty) (hr : r ∈ costs A) : 1 ≤ r := by
  obtain ⟨R,hR⟩ := ha
  obtain ⟨S,w,hw,rfl⟩ := hr
  exact (hw.2 R hR).trans (sum_le_sum_of_subset_of_nonneg (filter_subset _ _)
    (fun x hx _ => hw.1 x hx))

/-- W1 通过复制和对偶化需要达到的分数刺穿界。 -/
def FractionalBound : Prop :=
  ∀ A, Valid A → fractional A ≤ 8965 * (packing A : ℝ)

/-- W7 在 θ = 15/16 的四次方形式，消去四次根。 -/
def SampleBound : Prop :=
  ∀ (A : Family) (S : Finset Point) (w : Point → ℝ) (r : ℝ) (m : ℕ),
    Valid A → 1 ≤ r → (∀ y ∈ S, 0 ≤ w y) → (∑ y ∈ S, w y) = 1 →
    (∀ R ∈ A, 1/r ≤ mass S w R) →
    ∃ U : Finset Point, U.card ≤ m ∧
      (packing (residual A U) : ℝ)^4 ≤ 24*(12*r)^4 * Real.exp (4-m*15/(16*r))

/-- 用六项部分和及六十四次幂做有理数比较。 -/
theorem exp_margin : 24 * ((8965:ℝ)*240)^4 < Real.exp (493/8) := by
  have h : (2615:ℝ)/1000 ≤ Real.exp (493/512) := by
    apply le_trans _ (Real.sum_le_exp_of_nonneg (by norm_num : (0:ℝ) ≤ 493/512) 6)
    norm_num [Finset.sum_range_succ,Nat.factorial]
  rw [show (493:ℝ)/8 = (64:ℕ)*((493:ℝ)/512) by norm_num,Real.exp_nat_mul]
  exact lt_of_lt_of_le (by norm_num) (pow_le_pow_left₀ (by norm_num) h 64)

theorem residual_small {r v : ℝ} {m : ℕ} (hr : 0 < r) (hm : 70*r ≤ m)
    (hv : v^4 ≤ 24*(12*r)^4 * Real.exp (4-m*15/(16*r))) :
    8965*v < r/20 := by
  have e : 4-(m:ℝ)*15/(16*r) ≤ -(493/8) := by
    rw [sub_le_comm,le_div_iff₀ (by positivity)]
    linarith
  have eq := hv.trans (mul_le_mul_of_nonneg_left (Real.exp_le_exp.mpr e) (by positivity))
  rw [Real.exp_neg,← div_eq_mul_inv,le_div_iff₀ (Real.exp_pos _)] at eq
  by_contra! contra
  have low : 0 < v := by linarith
  have pl := pow_le_pow_left₀ hr.le (show r ≤ 20*8965*v by linarith) 4
  have high := mul_lt_mul_of_pos_right exp_margin (show 0 < v^4 by positivity)
  linarith only [eq,pl,high]

theorem shrink (hF : FractionalBound) (hS : SampleBound)
    {A : Family} {r : ℝ} (ha : Valid A) (ne : A.Nonempty) (hr : r ∈ costs A) :
    ∃ U : Finset Point, (U.card : ℝ) ≤ 70*r+1 ∧
      fractional (residual A U) < r/20 := by
  have hr1 := cost_unit ne hr
  have hp : 0 < r := by linarith
  obtain ⟨S,w,hw,hs⟩ := hr
  have hm : ∑ x ∈ S, w x/r = 1 := by
    simp_rw [div_eq_mul_inv]
    rw [← sum_mul, hs, mul_inv_cancel₀ hp.ne']
  have hv (R) (hR : R ∈ A) : 1/r ≤ mass S (fun x => w x/r) R := by
    unfold mass
    simp_rw [div_eq_mul_inv]
    rw [← sum_mul]
    exact mul_le_mul_of_nonneg_right (hw.2 R hR) (by positivity)
  obtain ⟨U,hu,h⟩ := hS A S (fun x => w x/r) r ⌈70*r⌉₊ ha hr1
    (fun x hx => div_nonneg (hw.1 x hx) hp.le) hm hv
  have valid : Valid (residual A U) := fun R hR => ha R (mem_filter.mp hR).1
  exact ⟨U,(Nat.cast_le.mpr hu).trans (Nat.ceil_lt_add_one (by positivity)).le,
    (hF _ valid).trans_lt (residual_small hp (Nat.le_ceil _) h)⟩

/-- 对任意可行分数解取整。不假设达到最优值，也不把取整误差累计进常数。 -/
theorem round_cover (hF : FractionalBound) (hS : SampleBound)
    {A : Family} {r : ℝ} (ha : Valid A) (hr : r ∈ costs A) :
    ∃ U, Hits A U ∧ (U.card : ℝ) ≤ 74*r := by
  suffices ∀ n : ℕ, ∀ (B : Family) (b : ℝ), Valid B → b ∈ costs B → b ≤ n →
      ∃ U, Hits B U ∧ (U.card : ℝ) ≤ 74*b from
    this ⌈r⌉₊ A r ha hr (Nat.le_ceil _)
  intro n
  induction n using Nat.strong_induction_on with
  | ind n ih =>
    intro B b vb hb bn
    by_cases ne : B.Nonempty
    · have b1 := cost_unit ne hb
      obtain ⟨U,hu,small⟩ := shrink hF hS vb ne hb
      let A' := residual B U
      have vr : Valid A' := fun R hR => vb R (mem_filter.mp hR).1
      by_cases nr : A'.Nonempty
      · obtain ⟨a,ca,lt⟩ := exists_lt_of_csInf_lt (costs_nonempty A' vr) small
        have a1 := cost_unit nr ca
        have down : ⌈a⌉₊ < n := by
          have h : (⌈a⌉₊ : ℝ) < n := by linarith [Nat.ceil_lt_add_one (show 0 ≤ a by linarith)]
          exact_mod_cast h
        obtain ⟨V,hv,cv⟩ := ih ⌈a⌉₊ down A' a vr ca (Nat.le_ceil _)
        refine ⟨U ∪ V,?_,?_⟩
        · intro R hR
          by_cases hit : ∃ x ∈ U, x ∈ R
          · obtain ⟨x,xu,xr⟩ := hit
            exact ⟨x,mem_union_left _ xu,xr⟩
          · obtain ⟨x,xv,xr⟩ := hv R (mem_filter.mpr ⟨hR,hit⟩)
            exact ⟨x,mem_union_right _ xv,xr⟩
        · have h : ((U ∪ V).card : ℝ) ≤ U.card + (V.card : ℝ) := by
            exact_mod_cast card_union_le U V
          linarith
      · refine ⟨U,?_,by linarith⟩
        intro R hR
        by_contra missed
        exact nr ⟨R,mem_filter.mpr ⟨hR,missed⟩⟩
    · obtain ⟨S,w,hw,rfl⟩ := hb
      refine ⟨∅,fun R hR => (ne ⟨R,hR⟩).elim,?_⟩
      rw [card_empty,Nat.cast_zero]
      exact mul_nonneg (by norm_num) (sum_nonneg hw.1)

theorem piercing_bound (hF : FractionalBound) (hS : SampleBound)
    {A : Family} (ha : Valid A) :
    (piercing A : ℝ) ≤ 74 * fractional A ∧ (piercing A : ℝ) ≤ 663410 * packing A := by
  have hp : (piercing A : ℝ) / 74 ≤ fractional A := by
    refine le_csInf (costs_nonempty A ha) ?_
    intro r hr
    obtain ⟨U,hu,h⟩ := round_cover hF hS ha hr
    have cmp : piercing A ≤ U.card := Nat.sInf_le (show U.card ∈
      {k | ∃ V : Finset Point, Hits A V ∧ V.card = k} from ⟨U,hu,rfl⟩)
    rw [div_le_iff₀ (by norm_num : (0:ℝ)<74),mul_comm r]
    exact (Nat.cast_le.mpr cmp).trans h
  rw [div_le_iff₀ (by norm_num : (0:ℝ)<74)] at hp
  exact ⟨by linarith, by linarith [hF A ha]⟩

/-- 总稿第六章弱网上界到两项独立输入的归约。网点不要求取自 S。 -/
theorem weak_upper_of_bounds (hF : FractionalBound) (hS : SampleBound)
    (S : Finset Point) (w : Point → ℝ) (hw : ∀ x ∈ S, 0 ≤ w x)
    (hm : (∑ x ∈ S, w x) = 1) {ε : ℝ} (he : 0 < ε) :
    ∃ U, WeakNet S w ε U ∧ (U.card : ℝ) ≤ 74/ε := by
  have cost : 1/ε ∈ costs (heavy S w ε) := by
    refine ⟨S,_,heavy_cover S w he hw,?_⟩
    simp_rw [div_eq_mul_inv]
    rw [← sum_mul, hm]
  obtain ⟨U,hu,h⟩ := round_cover hF hS (heavy_valid S w he) cost
  exact ⟨U,weak_of_hits hu,by rwa [mul_one_div] at h⟩

end
end EpsNets3D.Transversals
