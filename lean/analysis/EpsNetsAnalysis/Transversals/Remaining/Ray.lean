module

public import EpsNetsAnalysis.Transversals.Remaining.Frame3

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap
open Nav Cube
noncomputable section
open scoped Classical

def Surface (p : V) : Prop :=
  0 ≤ p 0 ∧ p 0 ≤ 32 ∧ -32 ≤ p 1 ∧ p 1 ≤ 32 ∧ -32 ≤ p 2 ∧ p 2 ≤ 32 ∧
    (p 0 = 32 ∨ p 1 = -32 ∨ p 2 = -32 ∨ p 2 = 32)

-- 统一用宽度 64 的立方体。参数 r 与 1000 倍的整体归一化尺度相同。
def Ray (m : Bool) (u : V) (r : ℝ) :=
  0 < r ∧ r < 2000*u 0 ∧ (m = true → r ≤ 1000*‖u‖) ∧
    (m = true ∨ 0 ≤ u 1 → 1000*(u 0 + root*u 1) ≤ r)

def Together (u v : V) (r t : ℝ) :=
  2*inner ℝ u v ≤ ‖u‖*‖v‖ ∧
  2*inner ℝ u v*r ≤ ‖u‖^2*t ∧ 2*inner ℝ u v*t ≤ ‖v‖^2*r

def Limit (m : Bool) :=
  ∀ (P : Finset V) (u : V → V) (r : V → ℝ),
    (∀ p ∈ P, Surface (u p) ∧ Ray m (u p) (r p)) →
    (∀ p ∈ P, ∀ q ∈ P, p ≠ q → Together (u p) (u q) (r p) (r q)) →
    P.card ≤ if m then 5 else 6

def factor (p : V) := 32 / max (p 0) (max (-(p 1)) |p 2|)

theorem surface {p : V} (pos : 0 < p 0) (y : p 1 ≤ p 0) :
    0 < factor p ∧ Surface (factor p • p) := by
  let M := max (p 0) (max (-(p 1)) |p 2|)
  have l : p 0 ≤ M := le_max_left _ _
  have ly : -(p 1) ≤ M := (le_max_left _ _).trans (le_max_right _ _)
  have lz : |p 2| ≤ M := (le_max_right _ _).trans (le_max_right _ _)
  have m := pos.trans_le l
  have a : 0 < factor p := div_pos (by norm_num) m
  have e : factor p * M = 32 := div_mul_cancel₀ _ m.ne'
  have eq : p 0 = M ∨ -p 1 = M ∨ p 2 = M ∨ -p 2 = M := by
    unfold M
    rw [abs_eq_max_neg]
    have d (a b : ℝ) : a = max a b ∨ b = max a b := by
      rcases le_total a b with h|h
      · exact .inr (max_eq_right h).symm
      · exact .inl (max_eq_left h).symm
    rcases d (p 0) (max (-(p 1)) (max (p 2) (-(p 2)))) with e|e
    · exact .inl e
    rcases d (-(p 1)) (max (p 2) (-(p 2))) with h|h
    · exact .inr (.inl (h.trans e))
    rcases d (p 2) (-(p 2)) with g|g
    · exact .inr (.inr (.inl (g.trans (h.trans e))))
    · exact .inr (.inr (.inr (g.trans (h.trans e))))
  have u := mul_le_mul_of_nonneg_left l a.le
  have v := mul_le_mul_of_nonneg_left ly a.le
  have z := mul_le_mul_of_nonneg_left (y.trans l) a.le
  have z₁ := mul_le_mul_of_nonneg_left (abs_le.mp lz).1 a.le
  have z₂ := mul_le_mul_of_nonneg_left (abs_le.mp lz).2 a.le
  refine ⟨a,?_⟩
  simp only [Surface,PiLp.smul_apply,smul_eq_mul]
  refine ⟨(mul_pos a pos).le,by linarith,by linarith,by linarith,by linarith,by linarith,?_⟩
  rcases eq with f|f|f|f <;> rw [← f] at e <;> first
    | exact .inl e
    | exact .inr (.inl (by linarith only [e]))
    | exact .inr (.inr (.inl (by linarith only [e])))
    | exact .inr (.inr (.inr e))

def Raw (m : Bool) (p : V) (S : ℝ) :=
  0 < S ∧ S < 2*p 0 ∧ (m = true → S ≤ ‖p‖) ∧
    (m = true ∨ 0 ≤ p 1 → p 0 + root*p 1 ≤ S)

theorem scale {p : V} {S : ℝ} {m : Bool} (h : Raw m p S) :
    0 < factor p ∧ Surface (factor p • p) ∧ Ray m (factor p • p) (1000*factor p*S) := by
  have x : 0 < p 0 := by linarith [h.1,h.2.1]
  have y : p 1 ≤ p 0 := by
    by_cases a : 0 ≤ p 1
    · have r : 1 ≤ root := by linarith [root_range.1]
      linarith [h.2.2.2 (Or.inr a),h.2.1,mul_le_mul_of_nonneg_right r a]
    · linarith
  obtain ⟨f,s⟩ := surface x y
  refine ⟨f,s,mul_pos (mul_pos (by norm_num) f) h.1,?_,?_,?_⟩
  · rw [PiLp.smul_apply,smul_eq_mul]
    linarith only [mul_lt_mul_of_pos_left h.2.1 f]
  · intro e
    rw [norm_smul,Real.norm_eq_abs,abs_of_pos f]
    linarith only [mul_le_mul_of_nonneg_left (h.2.2.1 e) f.le]
  · intro c
    have t : m = true ∨ 0 ≤ p 1 := by
      rcases c with c|c
      · exact .inl c
      · rw [PiLp.smul_apply,smul_eq_mul] at c
        exact .inr (nonneg_of_mul_nonneg_right c f)
    simp only [PiLp.smul_apply,smul_eq_mul]
    linarith only [mul_le_mul_of_nonneg_left (h.2.2.2 t) f.le]

theorem together {p q : V} {S : ℝ} (s : 0 < S)
    (a : 0 < factor p) (b : 0 < factor q) (h : Apart p q) :
    Together (factor p • p) (factor q • q) (1000*factor p*S) (1000*factor q*S) := by
  have r := pair (half_pos a) (half_pos b) h
  dsimp only at r
  rw [mul_div_cancel₀ _ (by norm_num : (2:ℝ) ≠ 0),
      mul_div_cancel₀ _ (by norm_num : (2:ℝ) ≠ 0)] at r
  exact ⟨r.1,by linarith only [mul_le_mul_of_nonneg_right r.2.1 s.le],
    by linarith only [mul_le_mul_of_nonneg_right r.2.2 s.le]⟩

end
end EpsNets3D.Transversals.GreedyCap
