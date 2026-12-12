module

public import EpsNets3D.FatEllipseWeakNet
public import EpsNetsAnalysis.BinaryPlanar
public import EpsNetsAnalysis.BinaryCopies

@[expose] public section

namespace EpsNets3D.BinaryGrid
noncomputable section
open scoped Classical
open Finset

theorem V_budget (d t : ℕ) : 3 * lg (V d t) < 16*(8:ℝ)^d := by
  unfold V B
  rw [← pow_mul,lg_pow]
  have h := Z_bound d t
  have h' : 3*((Z d t:ℝ)*2) < 16*(8:ℝ)^d := by
    exact_mod_cast (show 3*(Z d t*2) < 16*8^d by omega)
  simpa using h'

def aspectFactor (ε c : ℝ) := 1 + min (lg (1/ε)) (lg (1+lg c))

theorem aspect_depth {ε c : ℝ} (he : 0 < ε) (hu : ε ≤ 1/4) (hc : 1 ≤ c) :
    ∃ d t : ℕ, 0 < t ∧ 1/4 < ε*t*2^d ∧ ε*t*2^d ≤ 1/2 ∧
      (∀ n, V d n ≤ c) ∧ aspectFactor ε c ≤ 7*((d:ℝ)+1) := by
  have hl : 0 ≤ lg c := by simpa [lg] using lg_mono zero_lt_one hc
  obtain ⟨m,hm,hm'⟩ := exists_nat_pow_near (x := 1/(2*ε)) (y := (2:ℝ))
    ((le_div_iff₀ (by positivity)).mpr (by linarith)) (by norm_num)
  obtain ⟨k,hk,hk'⟩ := exists_nat_pow_near (x := 1+lg c) (y := (8:ℝ))
    (by linarith) (by norm_num)
  let d := min m (k-1)
  have hd : d ≤ m := min_le_left _ _
  have hd' : d ≤ k-1 := min_le_right _ _
  let t : ℕ := 2^(m-d)
  have et : (t:ℝ) * 2^d = 2^m := by
    unfold t
    push_cast
    rw [← pow_add, Nat.sub_add_cancel hd]
  rw [le_div_iff₀ (by positivity)] at hm
  rw [div_lt_iff₀ (by positivity)] at hm'
  refine ⟨d,t,by unfold t; positivity,?_,?_,?_,?_⟩
  · rw [mul_assoc,et]; rw [pow_succ] at hm'; linarith
  · rw [mul_assoc,et]; linarith
  · intro n
    by_cases e : d = 0
    · simpa [e,V,B,Z] using hc
    have h1 : d+1 ≤ k := by omega
    have h2 := (pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 8) h1).trans hk
    rw [pow_succ] at h2
    have h3 : 1 ≤ (8:ℝ)^d := one_le_pow₀ (by norm_num)
    have h4 : lg (V d n) < lg c := by linarith [V_budget d n]
    exact le_of_not_gt (fun h => h4.not_ge (lg_mono (by linarith : 0 < c) h.le))
  · unfold aspectFactor
    by_cases h : m ≤ k-1
    · have e : d = m := min_eq_left h
      have h1 : 1/ε ≤ (2:ℝ)^(m+2) := by
        rw [div_le_iff₀ he,show m+2 = m+1+1 by rfl,pow_succ]
        linarith
      have h2 := lg_mono (by positivity) h1
      rw [lg_pow] at h2
      push_cast at h2
      rw [e]
      linarith [min_le_left (lg (1/ε)) (lg (1+lg c)),Nat.cast_nonneg (α := ℝ) m]
    · have h1 : k ≤ d+1 := by unfold d; omega
      have h2 := lg_mono (by linarith : 0 < 1+lg c) hk'.le
      rw [show (8:ℝ) = 2^3 by norm_num,← pow_mul,lg_pow] at h2
      push_cast at h2
      linarith [min_le_right (lg (1/ε)) (lg (1+lg c)),
        show (k:ℝ) ≤ d+1 by exact_mod_cast h1,Nat.cast_nonneg (α := ℝ) d]

def fatTangent (c : ℝ) (E : SemiAxisEllipse2 ℝ) :=
  E.isFat c ∧ E.a = 1 ∧ E.cy = E.b ∧ 1 ≤ E.b

def fatContains (c : ℝ) (E : {E : SemiAxisEllipse2 ℝ // E.isFat c}) (p : ℝ × ℝ) := E.val.contains p
def ftContains (c : ℝ) (E : {E // fatTangent c E}) (p : ℝ × ℝ) := E.val.contains p

def copyPoint (d i : ℕ) (r : Label) : ℝ × ℝ := (4*(i:ℝ)+X d r,Y d r ^ 2)
def copyTest (d i : ℕ) (q : Cell) : SemiAxisEllipse2 ℝ :=
  ⟨4*(i:ℝ)+A d q.1,V d q.2,1,V d q.2,zero_lt_one,zero_lt_one.trans_le (V_one _ _)⟩

theorem copy_iff {d i : ℕ} {r : Label} {q : Cell} (hr : r ∈ labels d) (hq : q ∈ cells d) :
    (copyTest d i q).contains (copyPoint d i r) ↔ hit d q r := by
  rw [← ellipse_iff hr hq]
  simp only [copyTest, copyPoint, SemiAxisEllipse2.contains, testEllipse,
    tangentEllipse, ellipsePoint,ContinuousAxisEllipse2.contains]
  simp only [add_sub_add_left_eq_sub, one_mul, div_eq_mul_inv]
  ring_nf

theorem copy_sep {i j : ℕ} (h : i ≠ j) {x y : ℝ} (hx : 3/4 < x ∧ x < 2) (hy : 3/4 < y ∧ y < 2) :
    4*(i:ℝ)+x+1 ≤ 4*(j:ℝ)+y ∨ 4*(j:ℝ)+y+1 ≤ 4*(i:ℝ)+x := by
  rcases lt_or_gt_of_ne h with h|h
  · left; linarith [show (i:ℝ)+1 ≤ j by exact_mod_cast h]
  · right; linarith [show (j:ℝ)+1 ≤ i by exact_mod_cast h]

theorem copy_out {i j : ℕ} (h : i ≠ j) (d : ℕ) (q : Cell) (r : Label) :
    ¬ (copyTest d i q).contains (copyPoint d j r) := by
  have ha := A_range d q.1
  have e := copy_sep h (show 3/4 < A d q.1 ∧ A d q.1 < 2 by constructor <;> linarith) (X_range d r)
  simp only [copyTest,copyPoint,SemiAxisEllipse2.contains,div_one,not_lt]
  apply le_add_of_le_of_nonneg _ (mul_self_nonneg _)
  rcases e with e|e <;> nlinarith

/-- 同时量化胖度与实阈值。相同的见证还满足单位水平半轴与公共下切线。 -/
theorem aspect_lower {ε c : ℝ} (he : 0 < ε) (hu : ε ≤ 1/4) (hc : 1 ≤ c) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧
      (∀ N, StrongNet (ftContains c) ε P N → aspectFactor ε c / (224*ε) ≤ N.card) ∧
      (∀ N, StrongNet (fatContains c) ε P N → aspectFactor ε c / (224*ε) ≤ N.card) := by
  obtain ⟨d,t,ht,h1,h2,hv,h3⟩ := aspect_depth he hu hc
  have good (i : ℕ) (q : Cell) : fatTangent c (copyTest d i q) := by
    have h := V_one d q.2
    refine ⟨⟨?_,?_⟩,rfl,rfl,h⟩
    · exact one_le_mul_of_one_le_of_one_le hc h
    · simpa [copyTest] using hv q.2
  let test := fun (i : ℕ) (q : {q // q ∈ cells d}) =>
    (⟨copyTest d i q.val,good i q.val⟩ : {E // fatTangent c E})
  have rep (i : ℕ) : Represents (fun q => ftContains c (test i q)) d (copyPoint d i) :=
    fun q hq => ⟨⟨q,hq⟩,fun r hr => copy_iff hr hq⟩
  have sep : ∀ i j, i ≠ j → ∀ r s, copyPoint d i r ≠ copyPoint d j s := by
    intro i j h r s e
    have heq : 4*(i:ℝ)+X d r = 4*(j:ℝ)+X d s := congrArg Prod.fst e
    rcases copy_sep h (X_range d r) (X_range d s) with h'|h' <;> linarith
  obtain ⟨P,hP,hN⟩ := Represents.copies (ranges := ftContains c) (copyPoint d) test rep sep
    (fun i j h q r => copy_out h d q.val r) he h2 ht
  have le : aspectFactor ε c / (224*ε) ≤ (t:ℝ)*(((labels d).card : ℝ)/2) := by
    rw [div_le_iff₀ (by positivity)]
    have h4 := mul_le_mul_of_nonneg_left (labels_lower d) (show 0 ≤ ε*t by positivity)
    have h5 := mul_le_mul_of_nonneg_left h1.le (show 0 ≤ (d:ℝ)+1 by positivity)
    linarith only [h3,h4,h5]
  refine ⟨P,hP,fun N h => le.trans (hN N h),?_⟩
  intro N h
  exact le.trans (hN N ⟨h.1,fun E => h.2 ⟨E.val,E.property.1⟩⟩)

end
end EpsNets3D.BinaryGrid
