module

public import EpsNetsAnalysis.TwoB.ChordEllipse

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {a b c d : Pt} {s t : ℝ}

def slope (a c : Pt) := (c.2-a.2)/(c.1-a.1)
def height (a c : Pt) (t : ℝ) := a.2+slope a c*(t-a.1)

@[simp] theorem height_start (a c : Pt) : height a c a.1 = a.2 := by simp [height]

theorem height_end (h : a.1 < c.1) : height a c c.1 = c.2 := by
  unfold height slope
  rw [div_mul_cancel₀ _ (sub_pos.mpr h).ne']
  ring

theorem height_lt (p : a.1 < t) (h : slope a b < slope a c) :
    height a b t < height a c t :=
  add_lt_add_right (mul_lt_mul_of_pos_right h (sub_pos.mpr p)) _

theorem height_le (p : a.1 < t) (h : slope a b ≤ slope a c) :
    height a b t ≤ height a c t :=
  add_le_add_right (mul_le_mul_of_nonneg_right h (sub_pos.mpr p).le) _

theorem height_segment (l : a.1 < t) (r : t < c.1) :
    Segment a c (t,height a c t) := by
  have h := l.trans r
  have u := sub_pos.mpr h
  refine ⟨fun e => h.ne (congrArg Prod.fst e), (t-a.1)/(c.1-a.1),
    div_pos (sub_pos.mpr l) u, (div_lt_one u).mpr (by linarith),?_⟩
  apply Prod.ext <;> simp only [blend,height,slope] <;> field_simp <;> ring

theorem height_inner (l : a.1 < b.1) (r : b.1 < c.1) (e : slope a b = slope a c) :
    Segment a c b := by
  have h := height_segment l r
  rw [show height a c b.1 = b.2 by
    unfold height
    rw [← e]
    exact height_end l] at h
  exact h

/-- 两条向右的线段在后一个起点与给定截面之间交换上下次序。 -/
def SwapAt (a c b d : Pt) (s : ℝ) :=
  (b.2 < height a c b.1 ∧ height a c s < height b d s) ∨
  (height a c b.1 < b.2 ∧ height b d s < height a c s)

theorem crossing_coord {u v g h : ℝ} (l : u < v)
    (op : (0 < g ∧ h < 0) ∨ (g < 0 ∧ 0 < h)) :
    ∃ w : ℝ, 0 < w ∧ w < 1 ∧ u < (1-w)*u+w*v ∧ (1-w)*u+w*v < v ∧ (1-w)*g+w*h = 0 := by
  have ne : g-h ≠ 0 := by rcases op with ⟨p,q⟩|⟨p,q⟩ <;> linarith
  let w := g/(g-h)
  have wp : 0 < w := by
    rcases op with ⟨p,q⟩|⟨p,q⟩
    · exact div_pos p (by linarith)
    · exact div_pos_of_neg_of_neg p (by linarith)
  have wt : w < 1 := by
    rcases op with ⟨p,q⟩|⟨p,q⟩
    · exact (div_lt_one (by linarith : 0 < g-h)).mpr (by linarith)
    · exact (div_lt_iff_of_neg (by linarith : g-h < 0)).mpr (by linarith)
  refine ⟨w,wp,wt,?_,?_,?_⟩
  · linarith only [mul_pos wp (sub_pos.mpr l)]
  · linarith only [mul_pos (sub_pos.mpr wt) (sub_pos.mpr l)]
  · unfold w
    field_simp
    ring

theorem SwapAt.intersect (h : SwapAt a c b d s)
    (l : a.1 < b.1) (m : b.1 < s) (u : s ≤ c.1) (v : s ≤ d.1) :
    ∃ p, Segment a c p ∧ Segment b d p := by
  let F t := height a c t-height b d t
  have q : (0 < F b.1 ∧ F s < 0) ∨ (F b.1 < 0 ∧ 0 < F s) := by
    simpa only [F,height_start,sub_pos,sub_neg,SwapAt] using h
  obtain ⟨w,_,_,i,j,e⟩ := crossing_coord m q
  let t := (1-w)*b.1+w*s
  have k : height a c t = height b d t := by
    unfold F height at e
    unfold height t
    linarith only [e]
  exact ⟨(t,height a c t),height_segment (l.trans i) (j.trans_le u),
    by rw [k]; exact height_segment i (j.trans_le v)⟩

theorem SwapAt.ends (h : SwapAt a c b d s) (l : a.1 < b.1)
    (m : b.1 < s) (u : s ≤ c.1) : c ≠ d := by
  rintro rfl
  have bc := m.trans_le u
  have atc := height_end (l.trans bc)
  have btc := height_end bc
  have e : (c.1-b.1)*(height a c s-height b c s) =
      (c.1-s)*(height a c b.1-b.2) := by
    unfold height at atc btc ⊢
    linear_combination (s-b.1)*atc - (s-b.1)*btc
  rcases h with ⟨x,y⟩|⟨x,y⟩
  · exact (mul_neg_of_pos_of_neg (sub_pos.mpr bc) (sub_neg.mpr y)).not_ge
      (e.symm ▸ mul_nonneg (sub_nonneg.mpr u) (sub_nonneg.mpr x.le))
  · exact (mul_pos (sub_pos.mpr bc) (sub_pos.mpr y)).not_ge
      (e.symm ▸ mul_nonpos_of_nonneg_of_nonpos (sub_nonneg.mpr u) (sub_nonpos.mpr x.le))

end
end EpsNets3D.TwoB.Upper
