module

public import EpsNetsAnalysis.Transversals.Remaining.Corners

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap

abbrev Interval := ℤ × ℤ
abbrev Box := Interval × Interval × Interval
abbrev Z3 := ℤ × ℤ × ℤ

def ends (r : Interval) := if r.1 = r.2 then [r.1] else [r.1,r.2]
def corners (B : Box) : List Z3 :=
  (ends B.1).flatMap fun x => (ends B.2.1).flatMap fun y =>
    (ends B.2.2).map fun z => (x,y,z)

noncomputable def point (i : Z3) : V := vec i.1 i.2.1 i.2.2
def between (r : Interval) (a : ℝ) : Prop := (r.1:ℝ) ≤ a ∧ a ≤ r.2
def within (B : Box) (p : V) : Prop :=
  between B.1 (p 0) ∧ between B.2.1 (p 1) ∧ between B.2.2 (p 2)

theorem interpolation {s : Interval} {x : ℝ} (m : between s x) :
    ∃ a b : ℝ, 0 ≤ a ∧ 0 ≤ b ∧ a+b = 1 ∧ a*s.1 + b*s.2 = x := by
  obtain ⟨lo,hi⟩ := m
  rcases (lo.trans hi).eq_or_lt with h|h
  · exact ⟨1,0,by norm_num,by norm_num,by norm_num,by linarith⟩
  · have g := sub_pos.mpr h
    refine ⟨(s.2-x)/(s.2-s.1),(x-s.1)/(s.2-s.1),
      div_nonneg (sub_nonneg.mpr hi) g.le,div_nonneg (sub_nonneg.mpr lo) g.le,?_,?_⟩
    · field_simp
      ring
    · field_simp
      ring

private theorem interpolate {P : V → Prop} (c : Stable P) (f : ℝ → V)
    (aff : ∀ x y a b : ℝ, a+b = 1 → a • f x + b • f y = f (a*x+b*y))
    {s : Interval} {x : ℝ} (m : between s x)
    (h : ∀ y ∈ ends s, P (f y)) : P (f x) := by
  have l : s.1 ∈ ends s := by unfold ends; split <;> simp
  have r : s.2 ∈ ends s := by unfold ends; split <;> simp_all
  obtain ⟨a,b,ha,hb,e,eq⟩ := interpolation m
  have g := c _ _ _ _ ha hb e (h _ l) (h _ r)
  rwa [aff _ _ _ _ e,eq] at g

theorem expand_vec (p : V) : vec (p 0) (p 1) (p 2) = p := by
  ext i
  fin_cases i <;> rfl

private theorem affX (y z : ℝ) (x w a b : ℝ) (e : a+b=1) :
    a • vec x y z + b • vec w y z = vec (a*x+b*w) y z := by
  ext i
  fin_cases i <;> simp [vec,← add_mul,e]

private theorem affY (x z : ℝ) (y w a b : ℝ) (e : a+b=1) :
    a • vec x y z + b • vec x w z = vec x (a*y+b*w) z := by
  ext i
  fin_cases i <;> simp [vec,← add_mul,e]

private theorem affZ (x y : ℝ) (z w a b : ℝ) (e : a+b=1) :
    a • vec x y z + b • vec x y w = vec x y (a*z+b*w) := by
  ext i
  fin_cases i <;> simp [vec,← add_mul,e]

-- 分别沿三个坐标插值。面、线段和单点都是允许的退化长方体。
theorem hull {B : Box} {u : V} (m : within B u) :
    Span ((corners B).map point) u := by
  intro P c h
  rw [← expand_vec u]
  apply interpolate c (fun x => vec x (u 1) (u 2)) (affX _ _) m.1
  intro x hx
  apply interpolate c (fun y => vec x y (u 2)) (affY _ _) m.2.1
  intro y hy
  apply interpolate c (fun z => vec x y z) (affZ _ _) m.2.2
  intro z hz
  exact h _ (List.mem_map.mpr ⟨(x,y,z),List.mem_flatMap.mpr ⟨x,hx,
    List.mem_flatMap.mpr ⟨y,hy,List.mem_map.mpr ⟨z,hz,rfl⟩⟩⟩,rfl⟩)

def zdot (i j : Z3) := i.1*j.1+i.2.1*j.2.1+i.2.2*j.2.2

theorem real_dot (i j : Z3) : inner ℝ (point i) (point j) = (zdot i j : ℝ) := by
  rw [dot]
  simp [zdot,point,vec]

theorem real_sq (i : Z3) : ‖point i‖^2 = (zdot i i : ℝ) := by
  rw [← real_inner_self_eq_norm_sq,real_dot]

end EpsNets3D.Transversals.GreedyCap
